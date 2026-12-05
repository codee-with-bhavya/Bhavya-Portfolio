import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

let jumping = false
let jumpTimer: number | undefined
let pendingTargetId: string | null = null

type SceneController = {
  prepare: () => void
  playInFromStart: () => void
  isActive: () => boolean
}

const sceneRegistry = new Map<string, SceneController>()

export const setSceneJumping = (value: boolean) => {
  jumping = value
  window.clearTimeout(jumpTimer)
  if (value) {
    jumpTimer = window.setTimeout(() => {
      jumping = false
    }, 1600)
  }
}

export const isSceneJumping = () => jumping

export const setPendingSceneTarget = (id: string | null) => {
  pendingTargetId = id
}

export const preparePendingScene = (id: string | null) => {
  if (!id) return
  const controller = sceneRegistry.get(id)
  controller?.prepare()
}

export const activatePendingScene = () => {
  if (!pendingTargetId) return
  const id = pendingTargetId
  pendingTargetId = null
  const controller = sceneRegistry.get(id)
  controller?.playInFromStart()
}

type SceneOptions = {
  ref: React.RefObject<HTMLElement | null>
  buildIn: () => gsap.core.Timeline
  buildOut: () => gsap.core.Timeline
  onActivate?: () => void
  onDeactivate?: () => void
  start?: string
  end?: string
}

export function useScene({ ref, buildIn, buildOut, onActivate, onDeactivate, start = 'top 72%', end = 'bottom 28%' }: SceneOptions) {
  const activeRef = useRef(false)

  useGSAP(() => {
    const el = ref.current
    if (!el) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const tl = buildIn().pause().progress(1)
      activeRef.current = true
      const id = el.id
      if (id) {
        sceneRegistry.set(id, {
          prepare: () => { tl.progress(1) },
          playInFromStart: () => { tl.progress(1) },
          isActive: () => true,
        })
      }
      return () => {
        if (id) sceneRegistry.delete(id)
        tl.kill()
        activeRef.current = false
      }
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let inTl: gsap.core.Timeline | null = null
      let outTl: gsap.core.Timeline | null = null
      let current: gsap.core.Timeline | null = null

      const makeIn = () => {
        inTl?.kill()
        inTl = buildIn().pause()
        return inTl
      }
      const makeOut = () => {
        outTl?.kill()
        outTl = buildOut().pause()
        return outTl
      }

      const prepareStart = () => {
        current?.kill()
        outTl?.kill()
        outTl = null
        const tl = makeIn()
        tl.pause(0)
        current = tl
        if (activeRef.current) {
          activeRef.current = false
          onDeactivate?.()
        }
      }

      const playIn = (forceFromStart = false) => {
        if (jumping && !forceFromStart) {
          // Suppress intermediate sections during nav jumps: keep hidden at start state.
          prepareStart()
          return
        }
        if (activeRef.current) {
          current?.kill()
        } else {
          // If we were in a prepared/hidden state, clear any out timeline.
          outTl?.kill()
          outTl = null
        }
        const tl = makeIn()
        current = tl
        if (!activeRef.current) {
          activeRef.current = true
          onActivate?.()
        }
        tl.restart(true)
      }

      const playOut = () => {
        if (jumping) {
          // During jumps, keep scenes hidden rather than flashing them visible.
          prepareStart()
          return
        }
        if (!activeRef.current) {
          current?.kill()
          const tl = makeOut()
          current = tl
          tl.progress(1)
          return
        }
        current?.kill()
        const tl = makeOut()
        current = tl
        activeRef.current = false
        onDeactivate?.()
        tl.play(0)
      }

      // Initial state: hidden/out. Also ensure an in-timeline at 0 is ready (no flash).
      outTl = buildOut().pause().progress(1)
      current = outTl
      inTl = buildIn().pause(0)

      const st = ScrollTrigger.create({
        trigger: el,
        start,
        end,
        onEnter: () => playIn(false),
        onEnterBack: () => playIn(false),
        onLeave: playOut,
        onLeaveBack: playOut,
      })

      const id = el.id
      if (id) {
        sceneRegistry.set(id, {
          prepare: () => {
            prepareStart()
          },
          playInFromStart: () => {
            playIn(true)
          },
          isActive: () => activeRef.current,
        })
      }

      if (st.isActive) {
        playIn(false)
      }

      return () => {
        if (id) sceneRegistry.delete(id)
        st.kill()
        current?.kill()
        inTl?.kill()
        outTl?.kill()
        if (activeRef.current) {
          activeRef.current = false
          onDeactivate?.()
        }
      }
    })

    return () => mm.revert()
  }, { scope: ref })
}

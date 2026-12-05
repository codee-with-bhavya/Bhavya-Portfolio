import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useScene } from '@/hooks/useScene'
import './About.css'

const CHIPS = ['Local LLMs', 'Web apps', 'Streaming', 'Desktop tools']

function Words({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">{w}</span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  )
}

export default function About() {
  const root = useRef<HTMLElement>(null)
  const drag = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const glare = useRef<HTMLSpanElement>(null)
  const floatsRef = useRef<gsap.core.Tween[]>([])
  const pulseRef = useRef<gsap.core.Tween | null>(null)
  const hintShownRef = useRef(false)
  const activeRef = useRef(false)
  const reduceRef = useRef(false)
  const finePointerRef = useRef(false)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: reduce)', () => {
      reduceRef.current = true
    })
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      reduceRef.current = false
    })
    mm.add('(hover: hover) and (pointer: fine)', () => {
      finePointerRef.current = true
      return () => {
        finePointerRef.current = false
      }
    })
    return () => mm.revert()
  }, { scope: root })

  useScene({
    ref: root,
    buildIn: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.about-drop', { autoAlpha: 0, scale: 0.97, y: 18 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0)
        .fromTo('.photo-clip', { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(2)' }, 0.3)
        .fromTo(
          '.about-photo img',
          { filter: 'blur(12px) brightness(1.7) saturate(0) contrast(1.02)' },
          { filter: 'blur(0px) brightness(1) saturate(0.95) contrast(1.02)', duration: 1.6, ease: 'power2.out', clearProps: 'filter' },
          0.15
        )
        .fromTo(
          '.about-copy .w',
          { autoAlpha: 0, y: '0.6em', filter: 'blur(4px)' },
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.55, stagger: 0.018, clearProps: 'filter' },
          0.2
        )
        .fromTo('.about-name', { '--ul': 0 }, { '--ul': 1, duration: 0.55, ease: 'power2.out' }, 0.85)
        .fromTo('.sparkle', { scale: 0, autoAlpha: 0, rotation: -20 }, { scale: 1, autoAlpha: 1, rotation: 0, stagger: 0.1, duration: 0.45, ease: 'back.out(2)' }, 0.8)
        .fromTo('.about-chip', { scale: 0, autoAlpha: 0, y: 14 }, { scale: 1, autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'back.out(2)' }, 0.95)

      return tl
    },
    buildOut: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.35 } })

      tl.to('.about-chip', { autoAlpha: 0, y: -10, scale: 0.9, stagger: 0.03 }, 0)
        .to('.sparkle', { autoAlpha: 0, scale: 0.6, stagger: 0.02 }, 0)
        .to('.about-copy .w', { autoAlpha: 0, y: '-0.35em', stagger: 0.006, duration: 0.3 }, 0.02)
        .to('.about-name', { '--ul': 0, duration: 0.25 }, 0)
        .to('.photo-clip', { autoAlpha: 0, y: -16, scale: 0.85, duration: 0.28 }, 0.04)
        .to('.about-drop', { autoAlpha: 0, yPercent: 10, rotation: 4, duration: 0.38, ease: 'power2.in' }, 0.05)
        .to('.about-photo img', { filter: 'blur(8px) brightness(1.4) saturate(0) contrast(1.02)', duration: 0.25, ease: 'power2.in' }, 0)
        .set('.about-hint', { autoAlpha: 0 }, 0)

      return tl
    },
    onActivate: () => {
      activeRef.current = true
      if (reduceRef.current) return

      if (!pulseRef.current) {
        pulseRef.current = gsap.to(root.current?.querySelectorAll('.sparkle') ?? [], {
          scale: 1.45,
          rotation: 45,
          duration: 1.1,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: { each: 0.35 },
          paused: true,
        })
      }
      pulseRef.current.play()

      if (!floatsRef.current.length) {
        const chips = Array.from(root.current?.querySelectorAll<HTMLElement>('.about-chip') ?? [])
        floatsRef.current = chips.map((chip, i) =>
          gsap.to(chip, {
            y: i % 2 ? 9 : -9,
            duration: 2 + i * 0.35,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            paused: true,
          })
        )
      }
      floatsRef.current.forEach((t) => t.play())

      const hint = root.current?.querySelector<HTMLElement>('.about-hint')
      if (hint && !hintShownRef.current && finePointerRef.current) {
        hintShownRef.current = true
        gsap.to(hint, { autoAlpha: 1, duration: 0.5, delay: 1.6, overwrite: 'auto' })
      }
    },
    onDeactivate: () => {
      activeRef.current = false
      pulseRef.current?.pause()
      floatsRef.current.forEach((t) => t.pause())

      const hint = root.current?.querySelector<HTMLElement>('.about-hint')
      if (hint) gsap.set(hint, { autoAlpha: 0 })

      const dragEl = drag.current
      const tiltEl = tilt.current
      const glareEl = glare.current
      if (dragEl) {
        gsap.killTweensOf(dragEl)
        gsap.set(dragEl, { x: 0, y: 0, rotation: 0 })
        dragEl.classList.remove('is-dragging')
      }
      if (tiltEl) {
        gsap.killTweensOf(tiltEl)
        gsap.set(tiltEl, { rotationX: 0, rotationY: 0 })
      }
      if (glareEl) {
        gsap.killTweensOf(glareEl)
        gsap.set(glareEl, { opacity: 0 })
      }
    },
  })

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const dragEl = drag.current
      const tiltEl = tilt.current
      const glareEl = glare.current
      if (!dragEl || !tiltEl || !glareEl) return

      gsap.set(tiltEl, { transformPerspective: 900 })
      const rx = gsap.quickTo(tiltEl, 'rotationX', { duration: 0.5, ease: 'power3.out' })
      const ry = gsap.quickTo(tiltEl, 'rotationY', { duration: 0.5, ease: 'power3.out' })

      let dragging = false
      let sx = 0
      let sy = 0

      const hideHint = () => {
        const hint = root.current?.querySelector<HTMLElement>('.about-hint')
        if (hint) gsap.to(hint, { autoAlpha: 0, duration: 0.25, overwrite: 'auto' })
      }

      const onEnter = () => {
        if (!activeRef.current) return
        gsap.to(glareEl, { opacity: 1, duration: 0.3, overwrite: 'auto' })
      }
      const onLeave = () => {
        rx(0)
        ry(0)
        gsap.to(glareEl, { opacity: 0, duration: 0.4, overwrite: 'auto' })
      }
      const onMove = (e: PointerEvent) => {
        if (!activeRef.current) return
        const r = dragEl.getBoundingClientRect()
        const nx = (e.clientX - r.left) / r.width
        const ny = (e.clientY - r.top) / r.height
        ry(gsap.utils.clamp(-8, 8, (nx - 0.5) * 16))
        rx(gsap.utils.clamp(-8, 8, (0.5 - ny) * 16))
        glareEl.style.setProperty('--gx', `${nx * 100}%`)
        glareEl.style.setProperty('--gy', `${ny * 100}%`)
        if (dragging) {
          const x = e.clientX - sx
          gsap.set(dragEl, { x, y: e.clientY - sy, rotation: x * 0.04 })
        }
      }
      const onDown = (e: PointerEvent) => {
        if (!activeRef.current) return
        dragging = true
        gsap.killTweensOf(dragEl)
        sx = e.clientX - (gsap.getProperty(dragEl, 'x') as number)
        sy = e.clientY - (gsap.getProperty(dragEl, 'y') as number)
        dragEl.setPointerCapture(e.pointerId)
        dragEl.classList.add('is-dragging')
        hideHint()
      }
      const onUp = () => {
        if (!dragging) return
        dragging = false
        dragEl.classList.remove('is-dragging')
        gsap.to(dragEl, { x: 0, y: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)', overwrite: 'auto' })
      }

      dragEl.addEventListener('pointerenter', onEnter)
      dragEl.addEventListener('pointerleave', onLeave)
      dragEl.addEventListener('pointermove', onMove)
      dragEl.addEventListener('pointerdown', onDown)
      dragEl.addEventListener('pointerup', onUp)
      dragEl.addEventListener('pointercancel', onUp)

      return () => {
        dragEl.removeEventListener('pointerenter', onEnter)
        dragEl.removeEventListener('pointerleave', onLeave)
        dragEl.removeEventListener('pointermove', onMove)
        dragEl.removeEventListener('pointerdown', onDown)
        dragEl.removeEventListener('pointerup', onUp)
        dragEl.removeEventListener('pointercancel', onUp)
      }
    })

    return () => mm.revert()
  }, { scope: root })

  return (
    <section className="section about" id="about" ref={root}>
      <div className="wrap about-grid">
        <div className="about-photo-wrap">
          <span className="sparkle sp1" aria-hidden>✦</span>
          <span className="sparkle sp2" aria-hidden>✦</span>
          <span className="sparkle sp3" aria-hidden>✦</span>
          <span className="sparkle sp4" aria-hidden>✦</span>

          <div className="about-drop">
            <div className="about-drag" ref={drag}>
              <div className="about-tilt" ref={tilt}>
                <div className="about-photo">
                  <div className="photo-clip" aria-hidden />
                  <img src="/images/about_portrait.png" alt="Bhavya Goyal portrait" draggable={false} />
                  <span className="about-glare" ref={glare} aria-hidden />
                </div>
              </div>
            </div>
          </div>

          {CHIPS.map((c, i) => (
            <span key={c} className={`about-chip chip-${i}`} aria-hidden>
              {c}
            </span>
          ))}
          <span className="about-hint" aria-hidden>psst, drag the photo</span>
        </div>

        <div className="about-copy">
          <p className="about-hello">
            <Words text="Hello!" />
          </p>
          <p className="about-lead">
            <Words text="Hi, my name is" />{' '}
            <strong className="about-name">
              <Words text="BHAVYA GOYAL" />
            </strong>
            <Words text=". I like turning ideas into practical software — from web apps and backend systems to desktop tools and AI workflows." />
          </p>
          <p>
            <Words text="I’m a 2nd-year Computer Science student at" />{' '}
            <strong>
              <Words text="J.C. Bose University of Science and Technology" />
            </strong>
            <Words text=", Faridabad. I enjoy building self-hosted, local-first products where performance, privacy, and clean design matter." />
          </p>
          <p>
            <Words text="Most of my projects explore the space between practical engineering and modern AI: local LLM tools, streaming apps, interactive web experiences, and systems that run lean on real hardware." />
          </p>
          <p>
            <Words text="I care about the details — resolving async bottlenecks, tuning memory usage, and shaping interfaces that feel fast, clear, and intentional." />
          </p>
        </div>
      </div>
    </section>
  )
}

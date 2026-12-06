import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isSceneJumping, useScene } from '@/hooks/useScene'
import './Journey.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const chapters = [
  { n: '01', total: '07', cat: 'EDUCATION', title: 'Computer Science', desc: "I'm studying Computer Science at J.C. Bose University of Science and Technology, building a strong foundation in programming, algorithms, data structures, databases, and software development.", tags: ['J.C. Bose University', 'CS'] },
  { n: '02', total: '07', cat: 'DEVELOPMENT', title: 'Web Development', desc: 'I started building for the web, learning how clean interfaces, responsive layouts, and solid JavaScript come together to create useful, accessible experiences.', tags: ['HTML', 'CSS', 'JavaScript'] },
  { n: '03', total: '07', cat: 'BACKEND', title: 'Backend & Systems', desc: 'I moved deeper into backend development with Python and FastAPI, exploring async workflows, HTTP streaming, APIs, and how to make systems reliable and efficient.', tags: ['Python', 'FastAPI', 'APIs'] },
  { n: '04', total: '07', cat: 'AI', title: 'Local LLM & AI', desc: 'I got fascinated by local-first AI: running models on your own hardware, understanding GGUF/llama.cpp, and building tools where nothing leaves your machine.', tags: ['llama.cpp', 'GGUF', 'Local AI'] },
  { n: '05', total: '07', cat: 'DESKTOP', title: 'Desktop Applications', desc: 'I built NeuroDesk, a desktop app for running 1300+ AI models offline. It taught me how to combine Go, Electron, and React into a polished, self-contained product.', tags: ['Go', 'Electron', 'React'] },
  { n: '06', total: '07', cat: 'CREATIVE', title: 'Creative Web Experiments', desc: 'I like pushing the browser with creative projects like Glyph-Face, turning photos into living text portraits that breathe, blink, and follow your cursor.', tags: ['Creative Coding', 'JavaScript', 'Canvas'] },
  { n: '07', total: '07', cat: 'MINDSET', title: 'Always Learning', desc: "Technology never stops evolving, and neither do I. I'm always exploring new tools, refining my craft, and looking for the next interesting problem to solve.", tags: ['Curiosity', 'Growth', 'Craft'] },
]

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const wrapIndex = (v: number, total: number) => ((v % total) + total) % total

export default function Journey() {
  const root = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useScene({
    ref: root,
    start: 'top 78%',
    buildIn: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.journey-intro > *', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, clearProps: 'transform' }, 0)
        .fromTo('.journey-stage', { autoAlpha: 0, y: 24, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, clearProps: 'transform' }, 0.08)
        .fromTo('.journey-progress', { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.6, clearProps: 'transform' }, 0.16)

      return tl
    },
    buildOut: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.35 } })

      tl.to('.journey-intro > *', { autoAlpha: 0, y: -14, stagger: 0.04, duration: 0.3 }, 0)
        .to('.journey-stage', { autoAlpha: 0, y: -18, scale: 0.985 }, 0.02)
        .to('.journey-progress', { autoAlpha: 0, x: 10, duration: 0.3 }, 0.02)

      return tl
    },
  })

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.journey-card', { clearProps: 'all' })
      setActive(0)
    })

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.journey-card')
      const wires = gsap.utils.toArray<SVGSVGElement>('.jc-wire')
      const total = cards.length
      const state = { p: 0 }
      let lastActive = -1

      const RADIUS = 215
      const STEP_DEG = 52

      const render = (progress: number) => {
        const activeIndex = clamp(Math.round(progress), 0, total - 1)
        if (activeIndex !== lastActive) {
          lastActive = activeIndex
          setActive(activeIndex)
        }

        cards.forEach((card, i) => {
          const offset = i - progress
          const abs = Math.abs(offset)

          const angleDeg = offset * STEP_DEG
          const rad = (angleDeg * Math.PI) / 180
          const y = Math.sin(rad) * RADIUS
          const z = Math.cos(rad) * RADIUS
          const rotateX = -angleDeg
          const scale = 1 - Math.min(abs, 1.35) * 0.08

          let opacity: number
          if (abs <= 1) {
            opacity = 1 - 0.08 * abs
          } else {
            const tFade = clamp((abs - 1) / (1.35 - 1), 0, 1)
            opacity = 0.92 * (1 - tFade)
          }

          const visible = abs <= 1.35
          const background =
            abs < 0.15
              ? '#ffffff'
              : offset < 0
                ? 'linear-gradient(180deg, #efeee9 0%, #f7f6f2 100%)'
                : 'linear-gradient(180deg, #d7d5ce 0%, #eae8e2 100%)'
          const shadowAlpha = abs < 0.15 ? 0.14 : 0.1
          const shadowBlur = abs < 0.15 ? 54 : 30
          const shadowY = abs < 0.15 ? 26 : 14

          gsap.set(card, {
            xPercent: -52,
            yPercent: -50,
            y,
            z,
            rotateX,
            scale,
            opacity,
            background,
            boxShadow: `0 ${shadowY}px ${shadowBlur}px -12px rgba(0, 0, 0, ${shadowAlpha})`,
            visibility: visible ? 'visible' : 'hidden',
            pointerEvents: abs < 0.5 ? 'auto' : 'none',
          })

          if (wires[i]) {
            gsap.set(wires[i], { rotation: progress * 28 })
          }
        })
      }

      render(0)

      gsap.to(state, {
        p: total - 1,
        ease: 'none',
        onUpdate: () => render(state.p),
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: `+=${(total - 1) * 600}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          invalidateOnRefresh: true,
          snap: {
            // Never let Journey's snap hijack a programmatic nav jump that passes over it.
            snapTo: (value: number) =>
              isSceneJumping() ? value : Math.round(value * (total - 1)) / (total - 1),
            duration: { min: 0.2, max: 0.5 },
            delay: 0.1,
            ease: 'power2.inOut',
          },
        },
      })
    })

    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.journey-card')
      const wires = gsap.utils.toArray<SVGSVGElement>('.jc-wire')
      const total = cards.length
      const state = { p: 0 }
      let lastActive = -1
      let autoTween: gsap.core.Tween | null = null
      let resumeTimer: number | undefined

      const RADIUS = 150
      const STEP_DEG = 42

      const render = (progress: number) => {
        const normalized = wrapIndex(progress, total)
        const activeIndex = Math.round(normalized) % total
        if (activeIndex !== lastActive) {
          lastActive = activeIndex
          setActive(activeIndex)
        }

        cards.forEach((card, i) => {
          let offset = i - normalized
          if (offset > total / 2) offset -= total
          if (offset < -total / 2) offset += total
          const abs = Math.abs(offset)
          const angleDeg = offset * STEP_DEG
          const rad = (angleDeg * Math.PI) / 180
          const y = Math.sin(rad) * RADIUS
          const z = Math.cos(rad) * RADIUS
          const rotateX = -angleDeg
          const scale = 1 - Math.min(abs, 2) * 0.08
          const visible = abs <= 2.2
          let opacity = 0
          if (abs <= 1) opacity = 1 - abs * 0.12
          else if (abs <= 2.2) opacity = 0.72 * (1 - (abs - 1) / 1.2)
          const activeLook = abs < 0.2

          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            y,
            z,
            rotateX,
            scale,
            opacity,
            background: activeLook ? '#ffffff' : 'linear-gradient(180deg, #efeee9 0%, #f7f6f2 100%)',
            boxShadow: activeLook
              ? '0 18px 36px -14px rgba(0,0,0,0.16)'
              : '0 10px 24px -14px rgba(0,0,0,0.12)',
            visibility: visible ? 'visible' : 'hidden',
            pointerEvents: abs < 0.55 ? 'auto' : 'none',
            zIndex: Math.round(100 - abs * 10),
          })

          if (wires[i]) gsap.set(wires[i], { rotation: progress * 18 })
        })
      }

      const stopAuto = () => {
        if (autoTween) {
          autoTween.kill()
          autoTween = null
        }
      }

      const startAuto = () => {
        stopAuto()
        autoTween = gsap.to(state, {
          p: `+=${total}`,
          duration: total * 3.2,
          ease: 'none',
          repeat: -1,
          onUpdate: () => render(state.p),
        })
      }

      const scheduleResume = () => {
        window.clearTimeout(resumeTimer)
        resumeTimer = window.setTimeout(startAuto, 1800)
      }

      render(0)
      startAuto()

      const stage = stageRef.current
      let startX = 0
      let startP = 0
      let dragging = false

      const onPointerDown = (e: PointerEvent) => {
        dragging = true
        startX = e.clientX
        startP = state.p
        stopAuto()
        window.clearTimeout(resumeTimer)
        stage?.setPointerCapture(e.pointerId)
      }
      const onPointerMove = (e: PointerEvent) => {
        if (!dragging) return
        const dx = e.clientX - startX
        state.p = startP - dx / 140
        render(state.p)
      }
      const onPointerUp = (e: PointerEvent) => {
        if (!dragging) return
        dragging = false
        const dx = e.clientX - startX
        if (Math.abs(dx) < 8) {
          const target = (e.target as HTMLElement).closest<HTMLElement>('.journey-card')
          if (target) {
            const idx = cards.indexOf(target)
            if (idx >= 0) {
              const current = wrapIndex(state.p, total)
              let delta = idx - current
              if (delta > total / 2) delta -= total
              if (delta < -total / 2) delta += total
              gsap.to(state, { p: state.p + delta, duration: 0.5, ease: 'power2.out', onUpdate: () => render(state.p) })
            }
          }
        } else {
          const snapped = Math.round(state.p)
          gsap.to(state, { p: snapped, duration: 0.45, ease: 'power2.out', onUpdate: () => render(state.p) })
        }
        scheduleResume()
        if (stage?.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId)
      }

      stage?.addEventListener('pointerdown', onPointerDown)
      stage?.addEventListener('pointermove', onPointerMove)
      stage?.addEventListener('pointerup', onPointerUp)
      stage?.addEventListener('pointercancel', onPointerUp)

      return () => {
        stopAuto()
        window.clearTimeout(resumeTimer)
        stage?.removeEventListener('pointerdown', onPointerDown)
        stage?.removeEventListener('pointermove', onPointerMove)
        stage?.removeEventListener('pointerup', onPointerUp)
        stage?.removeEventListener('pointercancel', onPointerUp)
      }
    })

    return () => mm.revert()
  }, { scope: root })

  const activeChapter = chapters[active]

  return (
    <section className="section journey" id="journey" ref={root}>
      <div className="journey-pin" ref={pinRef}>
        <div className="wrap journey-wrap">
          <div className="journey-split">
            <div className="journey-intro">
              <div className="eyebrow">The Journey</div>
              <h2 className="section-title">Beyond Code</h2>
              <p className="section-sub">Seven chapters that shape how I think, build, and create.</p>
            </div>

            <div className="journey-stage" aria-label="Journey chapters" ref={stageRef}>
              <div className="journey-viewport">
                <div className="jd-drum-core" aria-hidden="true">
                  <svg
                    className="jd-drum-svg"
                    viewBox="0 0 540 420"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="drumWallGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e5e3dc" />
                        <stop offset="32%" stopColor="#d2cfc6" />
                        <stop offset="68%" stopColor="#c4c1b7" />
                        <stop offset="100%" stopColor="#dedcd4" />
                      </linearGradient>
                      <linearGradient id="drumInnerShadow" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#bcb9af" />
                        <stop offset="100%" stopColor="#e2e0d8" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 468 18 C 520 18, 536 105, 536 210 C 536 315, 520 402, 468 402 L 420 402 C 472 402, 488 315, 488 210 C 488 105, 472 18, 420 18 Z"
                      fill="url(#drumWallGrad)"
                      stroke="#d5d2c8"
                      strokeWidth="1"
                    />
                    <path
                      d="M 54 22 L 456 22 C 492 22, 504 106, 504 210 C 504 314, 492 398, 456 398 L 54 398 C 32 398, 24 314, 24 210 C 24 106, 32 22, 54 22 Z"
                      fill="url(#drumInnerShadow)"
                      opacity="0.72"
                    />
                  </svg>
                </div>

                {chapters.map((c, i) => (
                  <article
                    className="journey-card"
                    key={c.n}
                    aria-label={`Chapter ${c.n} of ${c.total}: ${c.title}`}
                    aria-current={i === active ? 'true' : undefined}
                  >
                    <div className="jc-top">
                      <div className="jc-left">
                        <div className="jc-count">
                          {c.n} <span>/ {c.total}</span>
                        </div>
                        <div className="jc-chapter">CHAPTER {c.n}</div>
                      </div>
                      <div className="jc-cat">{c.cat}</div>
                    </div>
                    <div className="jc-body">
                      <div className="jc-copy">
                        <h3>{c.title}</h3>
                        <p>{c.desc}</p>
                        <div className="jc-tags">
                          {c.tags.map((t) => (
                            <span className="jc-pill" key={t}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="jc-accent" aria-hidden="true">
                        <svg className="jc-wire" viewBox="0 0 140 140" fill="none">
                          <circle cx="70" cy="70" r="54" stroke="#dcd9d0" strokeWidth="1" />
                          <circle cx="70" cy="70" r="26" stroke="#dcd9d0" strokeWidth="1" />
                          <line x1="70" y1="8" x2="70" y2="132" stroke="#dcd9d0" strokeWidth="1" />
                          <line x1="8" y1="70" x2="132" y2="70" stroke="#dcd9d0" strokeWidth="1" />
                        </svg>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="journey-progress" aria-hidden="true">
              <div className="jp-count">
                {activeChapter.n} <span>/ {activeChapter.total}</span>
              </div>
              <div className="jp-label">JOURNEY</div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

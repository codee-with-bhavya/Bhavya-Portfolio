import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScene } from '@/hooks/useScene'
import './Process.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const steps = [
  { n: '01', title: 'Understand', desc: 'I start by understanding the idea, the problem, and what the final experience should achieve.', tags: ['IDEA', 'GOALS', 'REQUIREMENTS'] },
  { n: '02', title: 'Design', desc: 'I shape the experience before building it: layout, visual hierarchy, interactions, and responsive behavior.', tags: ['UI/UX', 'FIGMA', 'LAYOUT', 'INTERACTION'] },
  { n: '03', title: 'Build', desc: 'I turn the design into a real product with modern structure, reusable components, and clean, maintainable code.', tags: ['FRONTEND', 'BACKEND', 'CODE'] },
  { n: '04', title: 'Refine', desc: 'I test, improve, and polish details: performance, animations, and the small touches that make a product feel complete.', tags: ['TESTING', 'PERFORMANCE', 'ANIMATION', 'POLISH'] },
]

export default function Process() {
  const root = useRef<HTMLElement>(null)

  // Scrubbed connecting line — kept independent from the scene in/out timelines
  // so progress scrubbing continues to work smoothly through #process.
  useGSAP(() => {
    const rootEl = root.current
    if (!rootEl) return

    const grid = rootEl.querySelector<HTMLElement>('.process-grid') ?? rootEl
    const lineDots = gsap.utils.toArray<HTMLElement>('.process-dot', rootEl)
    const stepDots = gsap.utils.toArray<HTMLElement>('.step-dot', rootEl)
    const fill = rootEl.querySelector<HTMLElement>('.process-line-fill')

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([...lineDots, ...stepDots], { autoAlpha: 1, scale: 1 })
      if (fill) gsap.set(fill, { scaleX: 1, scaleY: 1 })
    })

    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 768px)', () => {
      gsap.set(stepDots, { autoAlpha: 0, scale: 0 })
      gsap.set(lineDots, { autoAlpha: 0, scale: 0 })
      if (fill) gsap.set(fill, { scaleX: 1, scaleY: 0, transformOrigin: 'top center' })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.5,
        },
      })

      if (fill) {
        tl.to(fill, { scaleY: 1, duration: 1, ease: 'none' }, 0)
      }

      const positions = [0, 0.333, 0.666, 0.95]
      stepDots.forEach((dot, i) => {
        tl.to(dot, { autoAlpha: 1, scale: 1, duration: 0.08, ease: 'back.out(1.7)' }, positions[i] ?? 0)
      })
    })

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 769px)', () => {
      gsap.set(lineDots, { autoAlpha: 0, scale: 0 })
      gsap.set(stepDots, { autoAlpha: 1, scale: 1, clearProps: 'opacity,visibility,transform' })
      if (fill) gsap.set(fill, { scaleX: 0, scaleY: 1, transformOrigin: 'left center' })

      const lineTrack = rootEl.querySelector<HTMLElement>('.process-line')
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: lineTrack ?? rootEl,
          start: 'top 85%',
          end: 'top 40%',
          scrub: 0.5,
        },
      })

      if (fill) {
        tl.to(fill, { scaleX: 1, duration: 1, ease: 'none' }, 0)
      }

      const positions = [0, 0.333, 0.666, 0.95]
      lineDots.forEach((dot, i) => {
        tl.to(dot, { autoAlpha: 1, scale: 1, duration: 0.08, ease: 'back.out(1.7)' }, positions[i] ?? 0)
      })
    })

    return () => mm.revert()
  }, { scope: root })

  useScene({
    ref: root,
    start: 'top 78%',
    buildIn: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.process-head > *', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0)
        .fromTo('.process-step', { autoAlpha: 0, y: 30, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.12 }, 0.1)

      return tl
    },
    buildOut: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.35 } })

      tl.to('.process-head > *', { autoAlpha: 0, y: -14, stagger: 0.05, duration: 0.3 }, 0)
        .to('.process-step', { autoAlpha: 0, y: -18, scale: 0.96, stagger: 0.06 }, 0.02)

      return tl
    },
  })

  return (
    <section className="section process" id="process" ref={root}>
      <div className="wrap">
        <div className="process-head">
          <div>
            <div className="eyebrow">My Process</div>
            <h2 className="section-title">How I Build</h2>
          </div>
          <p className="process-lead">From a simple idea to a polished digital experience, with thoughtful development, design, and creative thinking at every stage.</p>
        </div>
        <div className="process-grid">
          <div className="process-line" aria-hidden>
            <div className="process-line-fill" />
            {steps.map((s, i) => (
              <span
                key={s.n}
                className="process-dot"
                style={{ '--dot-pos': `${(i / (steps.length - 1)) * 100}%` } as React.CSSProperties}
              />
            ))}
          </div>
          {steps.map((s) => (
            <article className="process-step" key={s.n}>
              <span className="step-dot" aria-hidden />
              <div className="step-num">STAGE {s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="step-tags">
                {s.tags.map((t) => (
                  <span className="step-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Process.css'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { n: '01', title: 'Understand', desc: 'I start by understanding the idea, the problem, and what the final experience should achieve.', tags: ['IDEA', 'GOALS', 'REQUIREMENTS'] },
  { n: '02', title: 'Design', desc: 'I shape the experience before building it: layout, visual hierarchy, interactions, and responsive behavior.', tags: ['UI/UX', 'FIGMA', 'LAYOUT', 'INTERACTION'] },
  { n: '03', title: 'Build', desc: 'I turn the design into a real product with modern structure, reusable components, and clean, maintainable code.', tags: ['FRONTEND', 'BACKEND', 'CODE'] },
  { n: '04', title: 'Refine', desc: 'I test, improve, and polish details: performance, animations, and the small touches that make a product feel complete.', tags: ['TESTING', 'PERFORMANCE', 'ANIMATION', 'POLISH'] },
]

export default function Process() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const lineDots = gsap.utils.toArray<HTMLElement>('.process-dot')
      const stepDots = gsap.utils.toArray<HTMLElement>('.step-dot')
      const fill = root.current?.querySelector<HTMLElement>('.process-line-fill')

      if (reduce) {
        gsap.set([...lineDots, ...stepDots], { autoAlpha: 1, scale: 1 })
        if (fill) gsap.set(fill, { scaleX: 1, scaleY: 1 })
        gsap.set('.process-head > *, .process-step', { autoAlpha: 1, y: 0, clearProps: 'transform' })
        return
      }

      gsap.from('.process-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0,
        y: 24,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
      })

      gsap.from('.process-step', {
        scrollTrigger: { trigger: '.process-grid', start: 'top 80%' },
        autoAlpha: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.65,
        ease: 'power3.out',
      })

      const mm = gsap.matchMedia()

      mm.add('(max-width: 768px)', () => {
        gsap.set(stepDots, { autoAlpha: 0, scale: 0 })
        gsap.set(lineDots, { autoAlpha: 0, scale: 0 })
        if (fill) gsap.set(fill, { scaleX: 1, scaleY: 0, transformOrigin: 'top center' })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.process-grid',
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

      mm.add('(min-width: 769px)', () => {
        gsap.set(lineDots, { autoAlpha: 0, scale: 0 })
        gsap.set(stepDots, { autoAlpha: 1, scale: 1, clearProps: 'opacity,visibility,transform' })
        if (fill) gsap.set(fill, { scaleX: 0, scaleY: 1, transformOrigin: 'left center' })

        const lineTrack = root.current?.querySelector<HTMLElement>('.process-line')
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: lineTrack ?? root.current,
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
    }, root)

    return () => ctx.revert()
  }, [])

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
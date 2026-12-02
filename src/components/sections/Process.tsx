import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Process.css'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { n: '01', title: 'Understand', desc: 'I start by understanding the idea, the problem, and what the final experience should achieve.', tags: ['IDEA', 'GOALS', 'REQUIREMENTS'] },
  { n: '02', title: 'Design', desc: 'I shape the experience before building it — layout, visual hierarchy, interactions, and responsive behavior.', tags: ['UI/UX', 'FIGMA', 'LAYOUT', 'INTERACTION'] },
  { n: '03', title: 'Build', desc: 'I turn the design into a real product with modern structure, reusable components, and clean, maintainable code.', tags: ['FRONTEND', 'BACKEND', 'CODE'] },
  { n: '04', title: 'Refine', desc: 'I test, improve, and polish details — performance, animations, and the small touches that make a product feel complete.', tags: ['TESTING', 'PERFORMANCE', 'ANIMATION', 'POLISH'] },
]

export default function Process() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.process-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.process-line', {
        scrollTrigger: { trigger: '.process-grid', start: 'top 80%' },
        scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power2.out'
      })
      gsap.from('.process-step', {
        scrollTrigger: { trigger: '.process-grid', start: 'top 80%' },
        autoAlpha: 0, y: 30, stagger: 0.12, duration: 0.65, ease: 'power3.out'
      })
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
          <p className="process-lead">From a simple idea to a polished digital experience — thoughtful development, design, and creative thinking at every stage.</p>
        </div>
        <div className="process-grid">
          <div className="process-line" aria-hidden>
            {steps.map(s => <span key={s.n} className="process-dot" />)}
          </div>
          {steps.map(s => (
            <article className="process-step" key={s.n}>
              <div className="step-num">STAGE {s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="step-tags">
                {s.tags.map(t => <span className="step-tag" key={t}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

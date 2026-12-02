import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '@/data/skillsData'
import './Skills.css'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.skills-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.skill-card', {
        scrollTrigger: { trigger: '.skills-grid', start: 'top 80%' },
        autoAlpha: 0, y: 30, stagger: 0.04, duration: 0.55, ease: 'power3.out'
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section skills" id="skills" ref={root}>
      <div className="wrap">
        <div className="skills-head">
          <span className="pill-badge">Technical Stack</span>
          <h2 className="section-title">MY SKILLSET</h2>
          <p className="section-sub">A comprehensive overview of my programming languages, frameworks, databases, and engineering tools.</p>
        </div>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-card" key={s.name}>
              <div className="skill-icon" aria-hidden><span>{s.icon}</span></div>
              <h3 className="skill-name">{s.name}</h3>
              <p className="skill-cat">{s.cat}</p>
              <div className="skill-tick" aria-hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

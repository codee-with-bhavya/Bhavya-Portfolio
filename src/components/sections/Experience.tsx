import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

const items = [
  {
    period: '2024 - PRESENT', tag: 'PERSONAL', title: 'Personal Projects', role: 'Independent Builder',
    skills: ['Full Stack Development', 'Local LLM Tooling', 'Backend Systems', 'UI/UX Design'],
    tech: ['Python', 'FastAPI', 'JavaScript', 'React', 'Git / GitHub'],
  },
  {
    period: '2025 - PRESENT', tag: 'FREELANCE', title: 'Freelance Developer', role: 'Independent',
    skills: ['Web Development', 'AI/LLM Integration', 'Performance Tuning', 'Bug Fixing'],
    tech: ['Python', 'FastAPI', 'JavaScript', 'React'],
  },
  {
    period: '2024 - PRESENT', tag: 'EDUCATION', title: 'CS Student', role: 'J.C. Bose University of Science and Technology',
    skills: ['Data Structures & Algorithms', 'Software Development', 'Problem Solving', 'Team Collaboration'],
    tech: ['C / C++', 'Python', 'SQL', 'Git'],
  },
]

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.exp-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.exp-card', {
        scrollTrigger: { trigger: '.exp-grid', start: 'top 80%' },
        autoAlpha: 0, y: 34, stagger: 0.12, duration: 0.7, ease: 'power3.out'
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section experience" id="experience" ref={root}>
      <div className="wrap">
        <div className="exp-head">
          <div className="eyebrow eyebrow-light">Career Path</div>
          <h2 className="section-title exp-title">WORK EXPERIENCE</h2>
          <p className="section-sub exp-sub">Hands-on experience through personal development, freelance work, and continuous creative practice.</p>
        </div>
        <div className="exp-grid">
          {items.map(it => (
            <article className="exp-card" key={it.title}>
              <div className="exp-top">
                <span className="exp-period">{it.period}</span>
                <span className="exp-tag">{it.tag}</span>
              </div>
              <h3>{it.title}</h3>
              <div className="exp-role">{it.role}</div>
              <div className="exp-label">Skills Gained</div>
              <ul className="exp-list">
                {it.skills.map(s => <li key={s}>{s}</li>)}
              </ul>
              <div className="exp-label">Technologies</div>
              <div className="exp-tech">
                {it.tech.map(t => <span className="chip chip-dark" key={t}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

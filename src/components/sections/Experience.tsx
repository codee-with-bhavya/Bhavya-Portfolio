import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Experience.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const items = [
  {
    period: '2026 - PRESENT', tag: 'PERSONAL', title: 'Personal Projects', role: 'Independent Builder',
    skills: ['Full Stack Development', 'Local LLM Tooling', 'Backend Systems', 'UI/UX Design'],
    tech: ['Python', 'FastAPI', 'JavaScript', 'React', 'Git / GitHub'],
  },
  {
    period: '2026 - PRESENT', tag: 'FREELANCE', title: 'Freelance Developer', role: 'Independent',
    skills: ['Web Development', 'AI/LLM Integration', 'Performance Tuning', 'Bug Fixing'],
    tech: ['Python', 'FastAPI', 'JavaScript', 'React'],
  },
  {
    period: '2026 - PRESENT', tag: 'EDUCATION', title: 'CS Student', role: 'J.C. Bose University of Science and Technology',
    skills: ['Data Structures & Algorithms', 'Software Development', 'Problem Solving', 'Team Collaboration'],
    tech: ['C / C++', 'Python', 'SQL', 'Git'],
  },
]

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.exp-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.exp-card', {
        scrollTrigger: { trigger: '.exp-grid', start: 'top 80%' },
        autoAlpha: 0, y: 30, stagger: 0.1, duration: 0.65, ease: 'power3.out'
      })
      gsap.to('.exp-wave-path', {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 20%', scrub: true }
      })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.exp-head > *, .exp-card', { autoAlpha: 1, clearProps: 'transform' })
    })
    return () => mm.revert()
  }, { scope: root })

  const handleScroll = () => {
    const el = trackRef.current
    if (!el) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.exp-card'))
    if (!cards.length) return
    const center = el.scrollLeft + el.clientWidth / 2
    let closest = 0
    let minDist = Infinity
    cards.forEach((card, i) => {
      const dist = Math.abs(center - (card.offsetLeft + card.offsetWidth / 2))
      if (dist < minDist) {
        minDist = dist
        closest = i
      }
    })
    setActive(closest)
  }

  return (
    <section className="section experience" id="experience" ref={root}>
      <div className="exp-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none">
          <g className="exp-wave-path">
            <path d="M-80,20 C120,38 260,2 440,20 C620,38 760,2 940,20 C1120,38 1260,2 1440,20 C1620,38 1760,2 1940,20" fill="none" stroke="#1a1626" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <div className="wrap">
        <div className="exp-head">
          <div className="eyebrow">Career Path</div>
          <h2 className="section-title">WORK EXPERIENCE</h2>
          <p className="section-sub">Hands-on experience through personal development, freelance work, and continuous creative practice.</p>
        </div>
        <div className="exp-grid" ref={trackRef} onScroll={handleScroll}>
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
                {it.tech.map(t => <span className="chip" key={t}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="exp-indicator" aria-hidden>
          <span className="exp-indicator-text">{String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <div className="exp-indicator-dots">
            {items.map((it, i) => (
              <span key={it.title} className={`exp-indicator-dot ${i === active ? 'is-active' : ''}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
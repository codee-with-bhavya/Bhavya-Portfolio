import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Compass } from 'lucide-react'
import './SoftSkills.css'

gsap.registerPlugin(ScrollTrigger)

const items = [
  { icon: <Compass size={20} strokeWidth={1.75} aria-hidden />, title: 'Leadership', desc: 'Guiding teams, managing tasks, and driving project completion with shared vision.' },
  { icon: '💬', title: 'Public Speaking', desc: 'Confident stage presence, anchoring summits, and delivering articulate technical ideas.' },
  { icon: '👥', title: 'Team Collaboration', desc: 'Collaborating across fields, building together, and engineering solutions in sync.' },
  { icon: '▣', title: 'Communication', desc: 'Clear, concise, and structured interactions in both business and technical contexts.' },
  { icon: '💡', title: 'Problem Solving', desc: 'Breaking down complex engineering tasks into clean, logical, and modular pieces.' },
  { icon: '↻', title: 'Adaptability', desc: 'Quick to pick up new frameworks, tools, and workflows as projects evolve.' },
  { icon: '✧', title: 'Creativity', desc: 'Blending cinematic aesthetics with software structure to build premium experiences.' },
  { icon: '◷', title: 'Time Management', desc: 'Balancing studies, client work, and building robust software platforms effectively.' },
]

export default function SoftSkills() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.soft-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.soft-card', {
        scrollTrigger: { trigger: '.soft-grid', start: 'top 80%' },
        autoAlpha: 0, y: 28, stagger: 0.06, duration: 0.55, ease: 'power3.out'
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section soft" id="soft-skills" ref={root}>
      <div className="wrap">
        <div className="soft-head">
          <span className="pill-badge">Core Competencies</span>
          <h2 className="section-title">PROFESSIONAL<br />SOFT SKILLS</h2>
          <p className="section-sub">Essential traits that make me an effective engineer, collaborator, and communicator.</p>
        </div>
        <div className="soft-grid">
          {items.map(it => (
            <article className="soft-card" key={it.title}>
              <div className="soft-icon" aria-hidden>{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import gsap from 'gsap'
import { Compass } from 'lucide-react'
import { useScene } from '@/hooks/useScene'
import './SoftSkills.css'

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

  useScene({
    ref: root,
    start: 'top 78%',
    buildIn: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.soft-head > *', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, clearProps: 'transform' }, 0)
        .fromTo('.soft-card', { autoAlpha: 0, y: 28, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.06, clearProps: 'transform' }, 0.1)

      return tl
    },
    buildOut: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.35 } })

      tl.to('.soft-head > *', { autoAlpha: 0, y: -14, stagger: 0.05, duration: 0.3 }, 0)
        .to('.soft-card', { autoAlpha: 0, y: -18, scale: 0.96, stagger: 0.04 }, 0.02)

      return tl
    },
  })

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

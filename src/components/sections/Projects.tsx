import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projectsData'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const root = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.projects-head > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.project-card', {
        scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' },
        autoAlpha: 0, y: 40, stagger: 0.14, duration: 0.75, ease: 'power3.out'
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const handleScroll = () => {
    const el = trackRef.current
    if (!el) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.project-card'))
    if (!cards.length) return
    const center = el.scrollLeft + el.clientWidth / 2
    let closest = 0
    let minDist = Infinity
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(center - cardCenter)
      if (dist < minDist) {
        minDist = dist
        closest = i
      }
    })
    setActive(closest)
  }

  const scrollToCard = (index: number) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelectorAll<HTMLElement>('.project-card')[index]
    if (!card) return
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <section className="section projects" id="projects" ref={root}>
      <div className="wrap">
        <div className="projects-head">
          <div className="eyebrow">Selected Work</div>
          <h2 className="section-title">Work that speaks for itself</h2>
          <p className="section-sub">A focused selection of work built around clear interfaces, thoughtful interaction, and practical digital experiences.</p>
        </div>
        <div className="projects-grid" ref={trackRef} onScroll={handleScroll}>
          {projects.map(p => (
            <article className="project-card" key={p.n}>
              <div className="project-shot">
                <img src={p.img} alt={p.title} style={{ objectPosition: p.pos }} />
                <span className="project-num">{p.n}</span>
              </div>
              <div className="project-body">
                <div className="project-kind">{p.kind}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map(t => <span className="chip" key={t}>{t}</span>)}
                </div>
                <div className="project-actions">
                  <a className="btn btn-primary btn-sm" href={p.code} target="_blank" rel="noreferrer">Code</a>
                  {p.live ? (
                    <a className="project-live" href={p.live} target="_blank" rel="noreferrer">Live Demo <span aria-hidden>↗</span></a>
                  ) : (
                    <span className="project-live is-disabled" aria-disabled="true">Live Demo <span aria-hidden>↗</span></span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="projects-dots" aria-hidden>
          {projects.map((p, i) => (
            <button
              key={p.n}
              type="button"
              className={`projects-dot ${i === active ? 'is-active' : ''}`}
              onClick={() => scrollToCard(i)}
              tabIndex={-1}
            />
          ))}
        </div>
      </div>
      <div className="projects-wave" aria-hidden>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0,40 C180,90 360,0 540,30 C720,60 900,100 1080,70 C1260,40 1380,20 1440,30 L1440,90 L0,90 Z" fill="#1a1626"/></svg>
      </div>
    </section>
  )
}
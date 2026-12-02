import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projectsData'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const root = useRef<HTMLElement>(null)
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

  return (
    <section className="section projects" id="projects" ref={root}>
      <div className="wrap">
        <div className="projects-head">
          <div className="eyebrow">Selected Work</div>
          <h2 className="section-title">Work that speaks for itself</h2>
          <p className="section-sub">A focused selection of work built around clear interfaces, thoughtful interaction, and practical digital experiences.</p>
        </div>
        <div className="projects-grid">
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
      </div>
      <div className="projects-wave" aria-hidden>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0,40 C180,90 360,0 540,30 C720,60 900,100 1080,70 C1260,40 1380,20 1440,30 L1440,90 L0,90 Z" fill="#1a1626"/></svg>
      </div>
    </section>
  )
}

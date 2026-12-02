import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Journey.css'

gsap.registerPlugin(ScrollTrigger)

const chapters = [
  { n: '01', total: '07', cat: 'EDUCATION', title: 'Computer Science', desc: "I'm studying Computer Science at J.C. Bose University of Science and Technology, building a strong foundation in programming, algorithms, data structures, databases, and software development.", tags: ['J.C. Bose University', 'CS'], ghost: 'Foundation' },
  { n: '02', total: '07', cat: 'DEVELOPMENT', title: 'Web Development', desc: 'I started building for the web — learning how clean interfaces, responsive layouts, and solid JavaScript come together to create useful, accessible experiences.', tags: ['HTML', 'CSS', 'JavaScript'], ghost: 'Building' },
  { n: '03', total: '07', cat: 'BACKEND', title: 'Backend & Systems', desc: 'I moved deeper into backend development with Python and FastAPI, exploring async workflows, HTTP streaming, APIs, and how to make systems reliable and efficient.', tags: ['Python', 'FastAPI', 'APIs'], ghost: 'Systems' },
  { n: '04', total: '07', cat: 'AI', title: 'Local LLM & AI', desc: 'I got fascinated by local-first AI — running models on your own hardware, understanding GGUF/llama.cpp, and building tools where nothing leaves your machine.', tags: ['llama.cpp', 'GGUF', 'Local AI'], ghost: 'Intelligence' },
  { n: '05', total: '07', cat: 'DESKTOP', title: 'Desktop Applications', desc: 'I built NeuroDesk, a desktop app for running 1300+ AI models offline. It taught me how to combine Go, Electron, and React into a polished, self-contained product.', tags: ['Go', 'Electron', 'React'], ghost: 'Desktop' },
  { n: '06', total: '07', cat: 'CREATIVE', title: 'Creative Web Experiments', desc: 'I like pushing the browser with creative projects like Glyph-Face — turning photos into living text portraits that breathe, blink, and follow your cursor.', tags: ['Creative Coding', 'JavaScript', 'Canvas'], ghost: 'Experiments' },
  { n: '07', total: '07', cat: 'MINDSET', title: 'Always Learning', desc: "Technology never stops evolving, and neither do I. I'm always exploring new tools, refining my craft, and looking for the next interesting problem to solve.", tags: ['Curiosity', 'Growth', 'Craft'], ghost: 'Forward' },
]

export default function Journey() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.journey-intro > *', {
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
        autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7, ease: 'power3.out'
      })
      const cards = gsap.utils.toArray<HTMLElement>('.journey-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scale: 0.94 + i * 0.005,
          autoAlpha: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[i + 1],
            start: 'top 85%',
            end: 'top 25%',
            scrub: true,
          }
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section journey" id="journey" ref={root}>
      <div className="wrap">
        <div className="journey-intro">
          <div className="eyebrow eyebrow-light">The Journey</div>
          <h2 className="section-title journey-title">Beyond Code</h2>
          <p className="section-sub journey-sub">Seven chapters that shape how I think, build, and create.</p>
        </div>
        <div className="journey-stack">
          {chapters.map((c, i) => (
            <article className="journey-card" key={c.n} style={{ top: `calc(var(--nav-h) + 24px + ${i * 14}px)` }}>
              <div className="jc-top">
                <div className="jc-count">{c.n} <span>/ {c.total}</span></div>
                <div className="jc-cat">{c.cat}<br /><strong>{c.n} / {c.total}</strong><br />JOURNEY</div>
              </div>
              <div className="jc-chapter">CHAPTER {c.n}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <div className="jc-tags">
                {c.tags.map(t => <span className="chip chip-dark" key={t}>{t}</span>)}
              </div>
              <div className="jc-ghost" aria-hidden>{c.ghost}</div>
            </article>
          ))}
        </div>
      </div>
      <div className="journey-wave" aria-hidden>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0,50 C220,0 360,100 560,60 C760,20 920,80 1120,50 C1320,20 1400,40 1440,50 L1440,90 L0,90 Z" fill="#f5f1e9"/></svg>
      </div>
    </section>
  )
}

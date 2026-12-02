import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Journey.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const chapters = [
  { n: '01', total: '07', cat: 'EDUCATION', title: 'Computer Science', desc: "I'm studying Computer Science at J.C. Bose University of Science and Technology, building a strong foundation in programming, algorithms, data structures, databases, and software development.", tags: ['J.C. Bose University', 'CS'] },
  { n: '02', total: '07', cat: 'DEVELOPMENT', title: 'Web Development', desc: 'I started building for the web — learning how clean interfaces, responsive layouts, and solid JavaScript come together to create useful, accessible experiences.', tags: ['HTML', 'CSS', 'JavaScript'] },
  { n: '03', total: '07', cat: 'BACKEND', title: 'Backend & Systems', desc: 'I moved deeper into backend development with Python and FastAPI, exploring async workflows, HTTP streaming, APIs, and how to make systems reliable and efficient.', tags: ['Python', 'FastAPI', 'APIs'] },
  { n: '04', total: '07', cat: 'AI', title: 'Local LLM & AI', desc: 'I got fascinated by local-first AI — running models on your own hardware, understanding GGUF/llama.cpp, and building tools where nothing leaves your machine.', tags: ['llama.cpp', 'GGUF', 'Local AI'] },
  { n: '05', total: '07', cat: 'DESKTOP', title: 'Desktop Applications', desc: 'I built NeuroDesk, a desktop app for running 1300+ AI models offline. It taught me how to combine Go, Electron, and React into a polished, self-contained product.', tags: ['Go', 'Electron', 'React'] },
  { n: '06', total: '07', cat: 'CREATIVE', title: 'Creative Web Experiments', desc: 'I like pushing the browser with creative projects like Glyph-Face — turning photos into living text portraits that breathe, blink, and follow your cursor.', tags: ['Creative Coding', 'JavaScript', 'Canvas'] },
  { n: '07', total: '07', cat: 'MINDSET', title: 'Always Learning', desc: "Technology never stops evolving, and neither do I. I'm always exploring new tools, refining my craft, and looking for the next interesting problem to solve.", tags: ['Curiosity', 'Growth', 'Craft'] },
]

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export default function Journey() {
  const root = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce), (max-width: 767px)', () => {
      gsap.set('.journey-intro > *, .journey-card, .journey-progress', { clearProps: 'all' })
    })

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.journey-card')
      const total = cards.length
      const state = { p: 0 }

      const render = (progress: number) => {
        const activeIndex = clamp(Math.round(progress), 0, total - 1)
        setActive((prev) => (prev === activeIndex ? prev : activeIndex))

        cards.forEach((card, i) => {
          const offset = i - progress
          const abs = Math.abs(offset)
          const dir = offset < 0 ? -1 : 1
          const t = clamp(abs, 0, 1)

          const visible = abs <= 1.35
          const y = lerp(0, 150 * dir, t)
          const z = lerp(145, 35, t)
          const rotateX = lerp(0, -40 * dir, t)
          const scale = lerp(1, 0.9, t)
          const opacity = !visible ? 0 : lerp(1, 0.88, clamp(abs, 0, 1.2))

          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            y,
            z,
            rotateX,
            scale,
            opacity,
            visibility: visible ? 'visible' : 'hidden',
            zIndex: Math.round(100 - abs * 10),
            pointerEvents: abs < 0.5 ? 'auto' : 'none',
          })

          if (abs < 0.5) {
            card.style.background = '#ffffff'
            card.style.boxShadow = '0 28px 60px -16px rgba(0, 0, 0, 0.14)'
          } else if (offset < 0) {
            card.style.background = '#f3f2ee'
            card.style.boxShadow = '0 14px 32px -12px rgba(0, 0, 0, 0.10)'
          } else {
            card.style.background = '#eceae4'
            card.style.boxShadow = '0 14px 32px -12px rgba(0, 0, 0, 0.10)'
          }
        })
      }

      render(0)

      gsap.from('.journey-intro > *', {
        autoAlpha: 0, y: 20, stagger: 0.08, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 80%' }
      })

      gsap.to(state, {
        p: total - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: `+=${(total - 1) * 600}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => render(self.progress * (total - 1)),
        }
      })
    })

    return () => mm.revert()
  }, { scope: root })

  const activeChapter = chapters[active]

  return (
    <section className="section journey" id="journey" ref={root}>
      <div className="journey-pin" ref={pinRef}>
        <div className="wrap journey-wrap">
          <div className="journey-split">
            <div className="journey-intro">
              <div className="eyebrow">— THE JOURNEY</div>
              <h2 className="section-title">Beyond Code</h2>
              <p className="section-sub">Seven chapters that shape how I think, build, and create.</p>
            </div>

            <div className="journey-stage" aria-label="Journey chapters">
              <div className="journey-drum" aria-hidden="true" />
              <div className="journey-viewport">
                {chapters.map((c) => (
                  <article className="journey-card" key={c.n}>
                    <div className="jc-top">
                      <div className="jc-left">
                        <div className="jc-count">{c.n} <span>/ {c.total}</span></div>
                        <div className="jc-chapter">CHAPTER {c.n}</div>
                      </div>
                      <div className="jc-cat">{c.cat}</div>
                    </div>
                    <div className="jc-body">
                      <div className="jc-copy">
                        <h3>{c.title}</h3>
                        <p>{c.desc}</p>
                        <div className="jc-tags">
                          {c.tags.map(t => <span className="jc-pill" key={t}>{t}</span>)}
                        </div>
                      </div>
                      <div className="jc-accent" aria-hidden="true">
                        <svg className="jc-wire" viewBox="0 0 140 140" fill="none">
                          <circle cx="70" cy="70" r="54" stroke="#dcd9d0" strokeWidth="1" />
                          <circle cx="70" cy="70" r="26" stroke="#dcd9d0" strokeWidth="1" />
                          <line x1="70" y1="8" x2="70" y2="132" stroke="#dcd9d0" strokeWidth="1" />
                          <line x1="8" y1="70" x2="132" y2="70" stroke="#dcd9d0" strokeWidth="1" />
                        </svg>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="journey-progress" aria-hidden="true">
              <div className="jp-count">{activeChapter.n} <span>/ {activeChapter.total}</span></div>
              <div className="jp-label">JOURNEY</div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

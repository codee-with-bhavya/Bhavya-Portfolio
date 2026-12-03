import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowDown } from 'lucide-react'
import './Hero.css'

gsap.registerPlugin(useGSAP)

const roles = ['Software Developer', 'CS Student', 'AI & LLM Builder']

function useTypewriter(words: string[], ready: boolean) {
  const [text, setText] = useState('')
  const [idx, setIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!ready) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setText(words[1]); return }
    const current = words[idx % words.length]
    let t: number
    if (!deleting && text === current) {
      t = window.setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIdx(i => (i + 1) % words.length)
    } else {
      const speed = deleting ? 38 : 72
      t = window.setTimeout(() => {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)))
      }, speed)
    }
    return () => clearTimeout(t)
  }, [text, deleting, idx, words, ready])

  return text
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const monitor = useRef<HTMLDivElement>(null)
  const typed = useTypewriter(roles, ready)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('.hero-reveal', { autoAlpha: 1, clearProps: 'transform' })
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!ready) {
        gsap.set('.hero-reveal', { autoAlpha: 0 })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hero-eyebrow', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 })
        .fromTo('.hero-title', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.35')
        .fromTo('.hero-sub', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo('.hero-actions .btn', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.5 }, '-=0.35')
        .fromTo('.hero-socials a', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.45 }, '-=0.3')
        .fromTo('.hero-monitor', { autoAlpha: 0, y: 40, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9 }, '-=0.7')
        .fromTo('.hero-side', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, '-=0.5')
        .fromTo('.hero-scroll', { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.5 }, '-=0.4')
    })

    return () => mm.revert()
  }, { scope: root, dependencies: [ready] })

  useEffect(() => {
    const el = monitor.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = (e.clientX - cx) / (r.width / 2)
      const dy = (e.clientY - cy) / (r.height / 2)
      const rx = gsap.utils.clamp(-6, 6, -dy * 6)
      const ry = gsap.utils.clamp(-8, 8, dx * 8)
      gsap.to(el, { rotateX: rx, rotateY: ry, duration: 0.5, ease: 'power2.out', transformPerspective: 900 })
    }
    const onLeave = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'power3.out' })
    window.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { window.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])

  return (
    <section className="section hero" id="home" ref={root}>
      <div className="hero-side hero-side-left hero-reveal">PORTFOLIO / 2026</div>
      <div className="hero-side hero-side-right hero-reveal">SCROLL TO EXPLORE</div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow hero-reveal">Welcome</div>
          <h1 className="hero-title hero-reveal">
            <span className="hero-line">Hi, I'm BHAVYA,</span>
            <span className="hero-line hero-role">
              <span className="typed">{typed}</span>
              <span className="caret" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero-sub hero-reveal">
            I build practical software, AI tools, and clean web experiences — from self-hosted systems and local LLM apps to fast, responsive frontends.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary hero-reveal" href="#projects">View My Work <span aria-hidden>→</span></a>
            <a className="btn btn-outline hero-reveal" href="#contact">Contact Me</a>
            <a className="btn btn-outline hero-reveal" href="#experience">View Resume</a>
          </div>
          <div className="hero-socials" aria-label="Social links">
            <a className="hero-reveal" href="https://github.com/codee-with-bhavya" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.46-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.36 1.08 2.94.83.09-.65.35-1.08.64-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
            </a>
            <a className="hero-reveal" href="https://www.linkedin.com/in/bhavya-goyal-053587287/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.6 9.9h2.68V19H5.6V9.9Zm4.36 0h2.56v1.24h.04c.36-.67 1.22-1.38 2.52-1.38 2.7 0 3.2 1.78 3.2 4.09V19h-2.68v-4.56c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41V19H9.96V9.9Z"/></svg>
            </a>
            <a className="hero-reveal" href="https://www.instagram.com/just_bhavya_irl/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a className="hero-reveal" href="https://mail.google.com/mail/?view=cm&fs=1&to=bhavayagoyal07@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email Bhavya">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/></svg>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-monitor hero-reveal" ref={monitor}>
            <div className="monitor-frame">
              <div className="monitor-topbar">
                <span className="monitor-label"><span className="monitor-led" />BHAVYA</span>
                <span className="monitor-on"><span className="monitor-on-dot" />ON</span>
              </div>
              <div className="monitor-screen">
                <img src="/images/hero_monitor.png" alt="Bhavya Goyal in monitor" />
              </div>
            </div>
            <div className="monitor-stand" />
            <div className="monitor-base" />
          </div>
        </div>
      </div>

      <a className="hero-scroll hero-reveal" href="#about" aria-label="Scroll to about">
        <ArrowDown size={18} />
      </a>
    </section>
  )
}
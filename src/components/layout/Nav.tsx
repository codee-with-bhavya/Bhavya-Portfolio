import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import './Nav.css'

gsap.registerPlugin(useGSAP)

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav({ ready }: { ready: boolean }) {
  const nav = useRef<HTMLElement>(null)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(nav.current, { autoAlpha: 1, clearProps: 'transform' })
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!ready) {
        gsap.set(nav.current, { autoAlpha: 0 })
        return
      }
      gsap.fromTo(nav.current, { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    })

    return () => mm.revert()
  }, { scope: nav, dependencies: [ready] })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map(link => link.href)
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setActive(`#${e.target.id}`)
      }
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 })
    ids.forEach(id => { const el = document.querySelector(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    e.stopPropagation()

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = document.querySelector(href)
    if (!target) return

    // Aim directly at the inner container/eyebrow so huge section padding-top is skipped
    const inner = target.querySelector('.skills-container, .wrap, .container') || target
    const navHeight = nav.current?.offsetHeight ?? 68
    const targetTop = inner.getBoundingClientRect().top + window.scrollY - navHeight - 24

    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' })
  }

  return (
    <nav className={`nav hero-reveal ${scrolled ? 'nav-scrolled' : ''}`} ref={nav}>
      <div className="nav-inner">
        <a
          className="nav-logo"
          href="#home"
          aria-label="Bhavya home"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          BHAVYA<span className="dot">.</span>
        </a>
        <div className="nav-links">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${active === link.href ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              <span className="nav-dot" />
              {link.label}
            </a>
          ))}
        </div>
        <a
          className="nav-hire"
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Hire Me
        </a>
      </div>
    </nav>
  )
}

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.about-photo', {
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
        autoAlpha: 0, y: 40, rotate: -6, duration: 0.9, ease: 'power3.out'
      })
      gsap.from('.about-copy > *', {
        scrollTrigger: { trigger: '.about-copy', start: 'top 78%' },
        autoAlpha: 0, y: 28, stagger: 0.12, duration: 0.7, ease: 'power3.out'
      })
      gsap.from('.sparkle', {
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
        scale: 0, autoAlpha: 0, stagger: 0.15, duration: 0.6, ease: 'back.out(2)', delay: 0.3
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section about" id="about" ref={root}>
      <div className="wrap about-grid">
        <div className="about-photo-wrap">
          <span className="sparkle sp1" aria-hidden>✦</span>
          <span className="sparkle sp2" aria-hidden>✦</span>
          <span className="sparkle sp3" aria-hidden>✦</span>
          <span className="sparkle sp4" aria-hidden>✦</span>
          <div className="about-photo">
            <div className="photo-clip" aria-hidden />
            <img src="/images/about_portrait.png" alt="Bhavya Goyal portrait" />
          </div>
        </div>

        <div className="about-copy">
          <p className="about-hello">Hello!</p>
          <p className="about-lead">
            Hi, my name is <strong>BHAVYA GOYAL</strong>. I like turning ideas into practical software — from web apps and backend systems to desktop tools and AI workflows.
          </p>
          <p>
            I’m a 2nd-year Computer Science student at <strong>J.C. Bose University of Science and Technology</strong>, Faridabad. I enjoy building self-hosted, local-first products where performance, privacy, and clean design matter.
          </p>
          <p>
            Most of my projects explore the space between practical engineering and modern AI: local LLM tools, streaming apps, interactive web experiences, and systems that run lean on real hardware.
          </p>
          <p>
            I care about the details — resolving async bottlenecks, tuning memory usage, and shaping interfaces that feel fast, clear, and intentional.
          </p>
        </div>
      </div>
    </section>
  )
}

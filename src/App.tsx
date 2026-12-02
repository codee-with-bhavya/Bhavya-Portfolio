import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Preloader from './components/layout/Preloader'
import Nav from './components/layout/Nav'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import SkillsDeck from './components/sections/SkillsDeck'
import Process from './components/sections/Process'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Journey from './components/sections/Journey'
import SoftSkills from './components/sections/SoftSkills'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import './styles/App.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const handleDone = useCallback(() => setLoaded(true), [])

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      ScrollTrigger.defaults({ markers: false })
      window.scrollTo(0, 0)
      return
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 1,
    })
    lenisRef.current = lenis
    lenis.scrollTo(0, { immediate: true })
    lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => { lenis.raf(time * 1000) }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Anchor scrolling
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href')
      if (!href || href === '#') return
      const el = document.querySelector(href)
      if (!el) return
      e.preventDefault()
      const navH = (document.querySelector('.nav') as HTMLElement | null)?.getBoundingClientRect().height ?? 76
      lenis.scrollTo(el as HTMLElement, { offset: -navH })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    window.scrollTo(0, 0)
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
      lenis.start()
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 100)
    return () => clearTimeout(t)
  }, [loaded])

  return (
    <>
      <Preloader onDone={handleDone} />
      <Nav ready={loaded} />
      <main>
        <Hero ready={loaded} />
        <About />
        <SkillsDeck />
        <Process />
        <Projects />
        <Experience />
        <Journey />
        <SoftSkills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

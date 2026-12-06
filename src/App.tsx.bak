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
import { activatePendingScene, isSceneJumping, preparePendingScene, setPendingSceneTarget, setSceneJumping } from './hooks/useScene'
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
    const getNavH = () => {
      const nav = document.querySelector('.nav') as HTMLElement | null
      const h = nav?.getBoundingClientRect().height ?? 76
      document.documentElement.style.setProperty('--nav-h', `${Math.round(h)}px`)
      return h
    }

    getNavH()
    const onResize = () => {
      getNavH()
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)
    void document.fonts.ready.then(() => {
      getNavH()
      ScrollTrigger.refresh()
    })
    return () => window.removeEventListener('resize', onResize)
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

    const onLenisScroll = () => ScrollTrigger.update()

    const raf = (time: number) => { lenis.raf(time * 1000) }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    let snapTimer: number | undefined
    let jumpTargetY: number | null = null
    let jumpActivated = false

    const getNavH = () => {
      const nav = document.querySelector('.nav') as HTMLElement | null
      const h = nav?.getBoundingClientRect().height ?? 76
      document.documentElement.style.setProperty('--nav-h', `${Math.round(h)}px`)
      return h
    }

    const clearSnap = () => {
      window.clearTimeout(snapTimer)
    }

    // Sections framed at 100svh already clear the fixed navbar with
    // padding-top: var(--nav-h), so scroll to their exact top (offset 0).
    // Other sections (e.g. pinned #journey) still need the nav offset.
    const FULL_HEIGHT_SECTION_IDS = new Set([
      'home',
      'about',
      'skills',
      'projects',
      'experience',
      'soft-skills',
      'contact',
    ])

    const getTargetY = (target: HTMLElement) => {
      const navH = getNavH()
      const spacer = target.closest('.pin-spacer') as HTMLElement | null
      const measureEl = spacer ?? target
      // padding-top: var(--nav-h) only applies above 900px, so mirror that breakpoint here.
      const isFramed = FULL_HEIGHT_SECTION_IDS.has(target.id) && window.innerWidth >= 901
      const offset = isFramed ? 0 : navH
      return Math.max(0, Math.round(measureEl.getBoundingClientRect().top + window.scrollY - offset))
    }

    const activateJumpIfNear = () => {
      if (!isSceneJumping() || jumpActivated || jumpTargetY === null) return
      if (Math.abs(window.scrollY - jumpTargetY) <= 40) {
        jumpActivated = true
        activatePendingScene()
      }
    }

    const finishJump = () => {
      if (!jumpActivated) {
        activatePendingScene()
      }
      setSceneJumping(false)
      jumpTargetY = null
      jumpActivated = false
      ScrollTrigger.refresh()
    }

    const scrollToTarget = (target: HTMLElement) => {
      clearSnap()
      setSceneJumping(true)
      setPendingSceneTarget(target.id || null)
      preparePendingScene(target.id || null)
      const targetY = getTargetY(target)
      jumpTargetY = targetY
      jumpActivated = false
      lenis.scrollTo(targetY, {
        duration: 0.9,
        lock: false,
        force: true,
        onComplete: finishJump,
      })
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href')
      if (!href || href === '#') return
      if (href === '#home') {
        e.preventDefault()
        setSceneJumping(true)
        setPendingSceneTarget('home')
        preparePendingScene('home')
        jumpTargetY = 0
        jumpActivated = false
        clearSnap()
        lenis.scrollTo(0, {
          duration: 0.7,
          force: true,
          lock: false,
          onComplete: finishJump,
        })
        return
      }
      const el = document.querySelector(href) as HTMLElement | null
      if (!el) return
      e.preventDefault()
      scrollToTarget(el)
    }
    document.addEventListener('click', onClick)

    const interruptJump = () => {
      clearSnap()
      if (isSceneJumping()) {
        if (!jumpActivated) {
          activatePendingScene()
        } else {
          setPendingSceneTarget(null)
        }
        setSceneJumping(false)
        jumpTargetY = null
        jumpActivated = false
      }
    }
    window.addEventListener('wheel', interruptJump, { passive: true })
    window.addEventListener('touchstart', interruptJump, { passive: true })

    const SNAP_SECTION_IDS = ['#home', '#about', '#skills', '#projects', '#experience', '#soft-skills', '#contact']

    const onScrollEnd = () => {
      if (isSceneJumping()) return
      const pinnedActive = ScrollTrigger.getAll().some((st) => st.pin && st.isActive)
      if (pinnedActive) return
      window.clearTimeout(snapTimer)
      snapTimer = window.setTimeout(() => {
        if (isSceneJumping()) return
        if (ScrollTrigger.getAll().some((st) => st.pin && st.isActive)) return
        const scrollY = window.scrollY
        const sections = SNAP_SECTION_IDS
          .map((id) => document.querySelector(id) as HTMLElement | null)
          .filter((el): el is HTMLElement => Boolean(el))
        if (!sections.length) return

        let closest = sections[0]
        let minDist = Infinity
        for (const section of sections) {
          const top = getTargetY(section)
          const dist = Math.abs(scrollY - top)
          if (dist < minDist) {
            minDist = dist
            closest = section
          }
        }

        if (minDist < 2 || minDist > 180) return
        setSceneJumping(true)
        setPendingSceneTarget(closest.id || null)
        preparePendingScene(closest.id || null)
        const targetY = getTargetY(closest)
        jumpTargetY = targetY
        jumpActivated = false
        lenis.scrollTo(targetY, {
          duration: 0.9,
          lock: false,
          force: true,
          onComplete: finishJump,
        })
      }, 140)
    }

    const onLenisScrollWithJump = () => {
      onLenisScroll()
      activateJumpIfNear()
    }

    const lenisEvents = lenis as unknown as {
      on: (event: 'scroll', cb: () => void) => void
      off: (event: 'scroll', cb: () => void) => void
    }
    const lenisAny = lenis as unknown as {
      on: (event: string, cb: () => void) => void
      off: (event: string, cb: () => void) => void
    }
    lenisEvents.on('scroll', onLenisScrollWithJump)
    lenisAny.on('scrollend', onScrollEnd)

    return () => {
      window.clearTimeout(snapTimer)
      document.removeEventListener('click', onClick)
      window.removeEventListener('wheel', interruptJump)
      window.removeEventListener('touchstart', interruptJump)
      lenisEvents.off('scroll', onLenisScrollWithJump)
      lenisAny.off('scrollend', onScrollEnd)
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
      setSceneJumping(false)
      setPendingSceneTarget(null)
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

import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useScene } from '@/hooks/useScene'
import { skills } from '@/data/skillsData'
import type { Skill } from '@/types'
import './SkillsDeck.css'

gsap.registerPlugin(useGSAP)

function SkillIcon({ icon }: { icon: Skill['icon'] }) {
  const c = { width: 32, height: 32, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true as const }
  switch (icon) {
    case 'javascript':
      return <svg {...c}><rect x="2" y="2" width="20" height="20" rx="4" fill="#111"/><path d="M8.5 16.2c.3.5.7.9 1.4.9.7 0 1.1-.3 1.1-1.4V10h1.7v5.8c0 1.8-1 2.6-2.7 2.6-1.4 0-2.3-.7-2.7-1.6l1.2-.6Zm6 .1c.4.6 1 1.1 1.9 1.1.8 0 1.3-.4 1.3-.9 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.4-1.4-2.4-3 0-1.5 1.1-2.6 2.9-2.6 1.3 0 2.2.4 2.8 1.6l-1.5 1c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.5.2c1.7.7 2.7 1.5 2.7 3.1 0 1.8-1.4 2.8-3.3 2.8-1.8 0-3-.9-3.6-2l1.7-.9Z" fill="#FFF4C7"/></svg>
    case 'typescript':
      return <svg {...c}><rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6"/><path d="M10.2 11.4H8.5v7.1h1.7v-7.1Zm-4.2 0h5.9v1.5H7.7v-1.5Zm9.2 1.4c.8 0 1.6.2 2.2.7l-.8 1.2c-.4-.3-.9-.5-1.4-.5-.6 0-.9.2-.9.6 0 .4.3.6 1.2.9 1.5.5 2.2 1.2 2.2 2.4 0 1.5-1.1 2.4-2.8 2.4-1 0-2-.3-2.7-.9l.9-1.2c.5.4 1.1.7 1.8.7.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1.2-1-1.4-.5-2.1-1.2-2.1-2.3 0-1.3 1-2.3 2.5-2.3Z" fill="#fff"/></svg>
    case 'react':
      return <svg {...c} stroke="#087ea4" strokeWidth="1.2"><circle cx="12" cy="12" r="2.1" fill="#087ea4" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></svg>
    case 'python':
      return <svg {...c}><path d="M11.9 2c-1.7 0-3 .2-3.8.6-.9.4-1.5 1.3-1.5 2.8V7h5.3v.8H5.2c-1.6 0-3 1-3.4 2.8-.5 2.1-.5 3.4 0 5.5.4 1.6 1.3 2.8 2.9 2.8H6.5v-2.5c0-1.8 1.6-3.4 3.4-3.4h5.3c1.5 0 2.7-1.2 2.7-2.7V5.4c0-1.4-1.2-2.5-2.7-2.8-.9-.2-2-.4-3.3-.6Z" fill="#4B8BBE"/><path d="M12.1 22c1.7 0 3-.2 3.8-.6.9-.4 1.5-1.3 1.5-2.8V17h-5.3v-.8h6.7c1.6 0 3-1 3.4-2.8.5-2.1.5-3.4 0-5.5-.4-1.6-1.3-2.8-2.9-2.8h-1.8v2.5c0 1.8-1.6 3.4-3.4 3.4H8.8c-1.5 0-2.7 1.2-2.7 2.7v4.9c0 1.4 1.2 2.5 2.7 2.8.9.2 2 .4 3.3.6Z" fill="#FFD43B"/><circle cx="9.7" cy="4.8" r=".8" fill="#fff"/><circle cx="14.3" cy="19.2" r=".8" fill="#fff"/></svg>
    case 'java':
      return <svg {...c}><path d="M8 18c0 1.1 1.8 2 4 2s4-.9 4-2-1.8-2-4-2-4 .9-4 2Z" stroke="#E76F51" strokeWidth="1.8"/><path d="M8 18v-2c0-1.1 1.8-2 4-2s4 .9 4 2v2" stroke="#E76F51" strokeWidth="1.8"/><path d="M10 12c.5-1 .5-1.8 0-2.8-.5-1-.5-1.8 0-2.7M13.5 12c.5-1 .5-1.8 0-2.8-.5-1-.5-1.8 0-2.7" stroke="#1a1626" strokeWidth="1.7" strokeLinecap="round"/></svg>
    case 'html':
      return <svg {...c}><path d="M4 3h16l-1.5 16.5L12 21l-6.5-1.5L4 3Z" fill="#E44D26"/><path d="M12 4.5v15l5.2-1.2L18.5 4.5H12Z" fill="#F16529"/><path d="M7 7h10l-.3 3H10l.2 2h6.3l-.5 5-4 1.2-4-1.2-.3-3h2l.1 1.3 2.2.7 2.2-.7.2-2.3H7.5L7 7Z" fill="#fff"/></svg>
    case 'css':
      return <svg {...c}><path d="M4 3h16l-1.5 16.5L12 21l-6.5-1.5L4 3Z" fill="#264DE4"/><path d="M12 4.5v15l5.2-1.2L18.5 4.5H12Z" fill="#2965F1"/><path d="M7 7h10l-.2 2H9.2l.2 2h7.2l-.5 5-4.1 1.2-4.1-1.2-.3-3h2l.2 1.3 2.2.7 2.2-.7.2-2.3H7.4L7 7Z" fill="#fff"/></svg>
    case 'gsap':
      return <svg {...c}><rect x="3" y="3" width="18" height="18" rx="5" fill="#88CE02"/><path d="M7 15.5c0-2 1.2-3.2 3.2-3.2h1.3v1.7h-1c-.9 0-1.4.5-1.4 1.4v.1c0 .9.5 1.4 1.4 1.4.6 0 1-.2 1.3-.6v-1h1.7v3h-1.4l-.1-.6c-.4.5-1 .8-1.8.8-1.9 0-3.2-1.2-3.2-3Zm6.6-3h1.8l1 2.7 1-2.7h1.8l-2.2 5.2c-.5 1.2-1.1 1.6-2.3 1.6h-.8v-1.5h.6c.5 0 .8-.2 1-.7l.1-.3-2-4.3Z" fill="#1a1626"/></svg>
    case 'mern':
      return <svg {...c}><path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2Z" fill="#68A063" opacity=".18" stroke="#68A063" strokeWidth="1.5"/><path d="M12 7v10M7 9.5l5 2.8 5-2.8" stroke="#1a1626" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'spring':
      return <svg {...c}><path d="M17.5 3.5c-2 2.2-5.5 2-8 3.2-3.2 1.5-4.8 4.6-4 7.8.8 3.3 3.8 5.7 7.2 5.5 3.8-.2 6.8-3.4 6.8-7.2 0-2.2-.8-4.1-2-5.8 1.2-1 2-2.2 2.4-3.5-.8.1-1.6 0-2.4 0Z" fill="#6DB33F"/><path d="M7 14.5c2.2-2.8 5.5-3.8 9.2-4.2-2.8 1.4-5.4 3.2-7 6.2-.8-.5-1.5-1.2-2.2-2Z" fill="#fff"/></svg>
    case 'fastapi':
      return <svg {...c}><circle cx="12" cy="12" r="9" fill="#009688"/><path d="M12.7 6.2L9 13h3l-.7 4.8L15 11h-3l.7-4.8Z" fill="#fff"/></svg>
    case 'rest':
      return <svg {...c} stroke="#5A4FCF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10M7 12h10M7 17h6"/><circle cx="17" cy="17" r="3"/><path d="M19.2 19.2L21 21"/></svg>
    case 'mongodb':
      return <svg {...c}><path d="M12 3s4 4 4 8.5c0 3.2-1.6 5.8-4 7.5-2.4-1.7-4-4.3-4-7.5C8 7 12 3 12 3Z" fill="#4DB33D"/><path d="M12 20v-6" stroke="#1a1626" strokeWidth="1.8" strokeLinecap="round"/></svg>
    case 'mongoose':
      return <svg {...c}><path d="M4 15.5c0-3 2.4-5.5 5.5-5.5h.5c.8-2.3 3-4 5.5-4 3 0 5.5 2.2 5.9 5.1A4.5 4.5 0 0 1 19.5 20h-11A4.5 4.5 0 0 1 4 15.5Z" fill="#880000" opacity=".18" stroke="#880000" strokeWidth="1.5"/><path d="M8 15h8" stroke="#880000" strokeWidth="1.8" strokeLinecap="round"/></svg>
    case 'firebase':
      return <svg {...c}><path d="M6.5 17.5L9 4.5l2.2 4.2L6.5 17.5Z" fill="#FFA000"/><path d="M12.8 11.2L14.8 7l2.7 10.5-4.7 2.8-4.7-2.8 4.7-6.3Z" fill="#F57F17"/><path d="M11.2 8.7L13 12l-6.5 5.5 4.7-8.8Z" fill="#FFCA28"/></svg>
    case 'vite':
      return <svg {...c}><path d="M21 3l-9 18L3 3l9 2 9-2Z" fill="#646CFF"/><path d="M21 3l-9 18V5l9-2Z" fill="#7B83FF"/><path d="M12 5L7 4l5 10 5-10-5 1Z" fill="#FFD62E"/></svg>
    case 'git':
      return <svg {...c}><path d="M21.6 11.4 12.6 2.4a1.4 1.4 0 0 0-2 0L8.7 4.3l2.4 2.4a1.7 1.7 0 0 1 2.2 2.2l2.3 2.3a1.7 1.7 0 1 1-1 1l-2.1-2.1v5.5a1.7 1.7 0 1 1-1.4 0V9.9a1.7 1.7 0 0 1-.9-2.2L7.8 5.2 2.4 10.6a1.4 1.4 0 0 0 0 2l9 9a1.4 1.4 0 0 0 2 0l8.2-8.2a1.4 1.4 0 0 0 0-2Z" fill="#F05032"/></svg>
    case 'github':
      return <svg {...c} fill="#181717"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
    case 'cloudflare':
      return <svg {...c}><path d="M16.5 10.5a4.5 4.5 0 0 0-8.6-1A3.5 3.5 0 0 0 4 13c0 .3 0 .7.1 1h12.7a3.3 3.3 0 0 0-.3-3.5Z" fill="#F38020"/><path d="M18.4 11.2c-.5 0-1 .1-1.4.3.4.7.6 1.5.6 2.3 0 .4 0 .8-.1 1.2h2.1a2 2 0 0 0-1.2-3.8Z" fill="#FBAD41"/></svg>
    case 'androidstudio':
      return <svg {...c}><path d="M7 8l-1.5-2.6M17 8l1.5-2.6M7 8a7 7 0 0 1 10 0M5 18v-5a7 7 0 0 1 2-5m10 10v-5a7 7 0 0 0-2-5M8.5 12.5h.01M15.5 12.5h.01M5 18h14" stroke="#3DDC84" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'chatgpt':
      return <svg {...c}><path d="M20 10.5a4.5 4.5 0 0 0-7.7-3.2A4.5 4.5 0 0 0 4.6 9a4.5 4.5 0 0 0 .6 6.2A4.5 4.5 0 0 0 11.7 20a4.5 4.5 0 0 0 7.7-1.7 4.5 4.5 0 0 0 .6-7.8Z" stroke="#10A37F" strokeWidth="1.5"/><path d="M8.5 8.8 15 12.5v3.8M15.5 8.8 9 12.5v3.8M12 6.7v4.1" stroke="#10A37F" strokeWidth="1.5" strokeLinecap="round"/></svg>
    case 'opencode':
      return <svg {...c}><rect x="3" y="3" width="18" height="18" rx="5" fill="#111"/><path d="M7.5 8.5 10 12l-2.5 3.5M12.5 15.5h4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'tailwind':
      return <svg {...c}><path d="M12 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6ZM7 12c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12Z" fill="#06B6D4"/></svg>
    case 'postman':
      return <svg {...c}><circle cx="12" cy="12" r="9" fill="#FF6C37"/><path d="M15.8 8.2 10 14l-.5 2 2-.5 5.8-5.8a1 1 0 0 0 0-1.4l-.1-.1a1 1 0 0 0-1.4 0Z" fill="#fff"/><path d="m10 14 1.5 1.5" stroke="#FF6C37" strokeWidth="1.2" strokeLinecap="round"/></svg>
    case 'lenis':
      return <svg {...c}><rect x="3" y="3" width="18" height="18" rx="5" fill="#111"/><path d="M7 8c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1M7 12c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1M7 16c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/></svg>
    case 'scrolltrigger':
      return <svg {...c}><rect x="3" y="3" width="18" height="18" rx="5" fill="#88CE02"/><path d="M12 6v12M8 9l4-3 4 3M8 15l4 3 4-3" stroke="#1a1626" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    case 'gsapreact':
      return <svg {...c}><rect x="3" y="3" width="18" height="18" rx="5" fill="#0AE448" opacity=".18"/><circle cx="12" cy="12" r="2.1" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="7.5" ry="3.2" stroke="#61DAFB" strokeWidth="1.2"/><ellipse cx="12" cy="12" rx="7.5" ry="3.2" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="7.5" ry="3.2" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(120 12 12)"/></svg>
    case 'lucide':
      return <svg {...c} stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19l4-1 9-9a1.8 1.8 0 0 0-2.5-2.5l-9 9-1 4Z"/><path d="M13.5 6.5l4 4"/><path d="M5 19l3-3"/></svg>
    case 'npm':
      return <svg {...c}><rect x="2" y="2" width="20" height="20" rx="4" fill="#CB3837"/><path d="M7 7h10v10h-2V9h-3v8H7V7Z" fill="#fff"/></svg>
    default:
      return <span className="skill-fallback" aria-hidden>{icon}</span>
  }
}

const BASE_RX = 7
const BASE_RY = -4
const BASE_RZ = -1.2

export default function SkillsDeck() {
  const root = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const sheen = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const activeSkill = skills[active] ?? skills[0]
  const reduceRef = useRef(false)
  const tiltAttachRef = useRef<(() => void) | null>(null)
  const tiltDetachRef = useRef<(() => void) | null>(null)

  // Tilt controller: runs the rAF lerp only while attached (i.e. #skills is active).
  useGSAP(() => {
    reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const el = deck.current
    const stage = stageRef.current
    if (!el || !stage) return

    let current = { rx: BASE_RX, ry: BASE_RY, tx: 0, ty: 0 }
    let target = { rx: BASE_RX, ry: BASE_RY, tx: 0, ty: 0 }
    let raf = 0
    let attached = false

    const apply = (rx: number, ry: number, tx: number, ty: number) => {
      el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${BASE_RZ}deg) translate3d(${tx}px, ${ty}px, 0)`
    }
    // Set resting pose without starting rAF; GSAP entrance animates opacity/y only.
    apply(BASE_RX, BASE_RY, 0, 0)

    const tick = () => {
      current.rx += (target.rx - current.rx) * 0.12
      current.ry += (target.ry - current.ry) * 0.12
      current.tx += (target.tx - current.tx) * 0.12
      current.ty += (target.ty - current.ty) * 0.12
      apply(current.rx, current.ry, current.tx, current.ty)

      const dx = Math.abs(target.rx - current.rx) + Math.abs(target.ry - current.ry) + Math.abs(target.tx - current.tx) + Math.abs(target.ty - current.ty)
      if (dx > 0.02) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
        apply(target.rx, target.ry, target.tx, target.ty)
      }
    }
    const start = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      const normX = (e.clientX - r.left) / r.width - 0.5
      const normY = (e.clientY - r.top) / r.height - 0.5
      target.ry = Math.max(-9, Math.min(9, normX * 18))
      target.tx = Math.max(-16, Math.min(16, normX * 32))
      target.rx = Math.max(0, Math.min(12, 6 - normY * 12))
      target.ty = Math.max(-12, Math.min(12, normY * 24))
      if (sheen.current) {
        sheen.current.style.opacity = '1'
        sheen.current.style.background = `radial-gradient(circle at ${(normX + 0.5) * 100}% ${(normY + 0.5) * 100}%, rgba(255,255,255,0.8), rgba(255,255,255,0) 45%)`
      }
      start()
    }
    const onLeave = () => {
      target = { rx: BASE_RX, ry: BASE_RY, tx: 0, ty: 0 }
      if (sheen.current) sheen.current.style.opacity = '0'
      start()
    }

    const attach = () => {
      if (attached) return
      attached = true
      current = { rx: BASE_RX, ry: BASE_RY, tx: 0, ty: 0 }
      target = { rx: BASE_RX, ry: BASE_RY, tx: 0, ty: 0 }
      apply(BASE_RX, BASE_RY, 0, 0)
      if (sheen.current) sheen.current.style.opacity = '0'
      stage.addEventListener('pointermove', onMove)
      stage.addEventListener('pointerleave', onLeave)
    }
    const detach = () => {
      if (!attached) return
      attached = false
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      if (sheen.current) sheen.current.style.opacity = '0'
    }

    tiltAttachRef.current = attach
    tiltDetachRef.current = detach

    return () => {
      detach()
      tiltAttachRef.current = null
      tiltDetachRef.current = null
    }
  }, { scope: root })

  useScene({
    ref: root,
    buildIn: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.skills-head > *', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0)
        .fromTo('.skills-deck', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 0.1)
        .fromTo('.skill-key', { autoAlpha: 0, y: 24, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.025, ease: 'back.out(1.5)' }, 0.2)

      return tl
    },
    buildOut: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.35 } })

      tl.to('.skills-head > *', { autoAlpha: 0, y: -14, stagger: 0.05, duration: 0.3 }, 0)
        .to('.skills-deck', { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, 0.02)
        .to('.skill-key', { autoAlpha: 0, y: -18, scale: 0.92, stagger: 0.02 }, 0.02)

      return tl
    },
    onActivate: () => {
      tiltAttachRef.current?.()
    },
    onDeactivate: () => {
      tiltDetachRef.current?.()
    },
  })

  const animateReadout = () => {
    if (reduceRef.current || !readoutRef.current) return
    gsap.fromTo(readoutRef.current, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out', overwrite: true })
  }

  const activate = (i: number) => {
    if (i === active) return
    setActive(i)
    requestAnimationFrame(animateReadout)
  }

  const onEnter = (i: number, e: ReactPointerEvent<HTMLButtonElement>) => {
    activate(i)
    if (!reduceRef.current) gsap.to(e.currentTarget, { scale: 1.09, z: 12, duration: 0.2, ease: 'power2.out', overwrite: 'auto' })
  }
  const onLeaveKey = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!reduceRef.current) gsap.to(e.currentTarget, { scale: 1, z: 0, duration: 0.22, ease: 'power2.out', overwrite: 'auto' })
  }
  const onDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!reduceRef.current) gsap.to(e.currentTarget, { scale: 0.95, z: 0, duration: 0.08, ease: 'power2.out', overwrite: 'auto' })
  }
  const onUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!reduceRef.current) gsap.to(e.currentTarget, { scale: 1.09, z: 12, duration: 0.14, ease: 'power2.out', overwrite: 'auto' })
  }

  return (
    <section className="section skills" id="skills" ref={root}>
      <div className="wrap">
        <div className="skills-head">
          <span className="pill-badge">Technical Stack</span>
          <h2 className="section-title">MY SKILLSET</h2>
          <p className="section-sub">A tactile macro-pad of the languages, frameworks, and tools I use to build.</p>
        </div>

        <div className="skills-stage">
          <div className="deck-stage" ref={stageRef}>
            <div className="skills-deck" ref={deck}>
              <div className="skills-deck-sheen" ref={sheen} aria-hidden />
              <div className="skills-grid" role="list" aria-label="Skills">
                {skills.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="listitem"
                    className={`skill-key${active === i ? ' is-active' : ''}`}
                    style={{ '--key-tint': s.tint, '--key-accent': s.accent } as React.CSSProperties}
                    onPointerEnter={(e) => onEnter(i, e)}
                    onPointerLeave={onLeaveKey}
                    onPointerDown={onDown}
                    onPointerUp={onUp}
                    onPointerCancel={onLeaveKey}
                    onFocus={() => { activate(i) }}
                    aria-label={`${s.name} - ${s.category}`}
                  >
                    <span className="skill-keycap">
                      <span className="skill-icon"><SkillIcon icon={s.icon} /></span>
                      <span className="skill-name">{s.name}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="skills-readout" aria-live="polite">
            <div className="skills-readout-inner" ref={readoutRef}>
              <div className="skills-readout-eyebrow">
                <span>{String(active + 1).padStart(2, '0')}</span>
                <span className="skills-readout-sep">/</span>
                <span>{activeSkill.category}</span>
              </div>
              <div className="skills-readout-name">{activeSkill.name}</div>
              <p className="skills-readout-desc">{activeSkill.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

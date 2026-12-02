import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import './Preloader.css'

type Props = { onDone: () => void }

export default function Preloader({ onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const played = useRef(false)

  useLayoutEffect(() => {
    if (played.current) return
    played.current = true

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onDone()
      if (root.current) root.current.style.display = 'none'
      return
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          onDone()
        },
      })
      tl.set('.pl-welcome, .pl-name .char, .pl-role, .pl-init', { autoAlpha: 0 })
        .set('.pl-name .char', { yPercent: 120 })
        .to('.pl-welcome', { autoAlpha: 1, duration: 0.5 })
        .from('.pl-rule', { scaleX: 0, duration: 0.6, stagger: 0.1 }, '<')
        .to('.pl-welcome', { autoAlpha: 0, duration: 0.35, delay: 0.45 })
        .to('.pl-name .char', { autoAlpha: 1, yPercent: 0, duration: 0.8, stagger: 0.045 }, '-=0.1')
        .to('.pl-role', { autoAlpha: 1, y: 0, duration: 0.5 }, '-=0.25')
        .fromTo('.pl-role', { y: 12 }, { y: 0, duration: 0.5 }, '<')
        .to('.pl-init', { autoAlpha: 1, duration: 0.3 }, '-=0.1')
        .to({}, { duration: 0.9 }) // hold for blinking dots
        .to('.pl-curtain', { yPercent: -100, duration: 0.9, ease: 'power4.inOut', stagger: 0.08 })
        .set(root.current, { display: 'none' })
    }, root)
    return () => ctx.revert()
  }, [onDone])

  const name = 'BHAVYA.'

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pl-curtain pl-curtain-a" />
      <div className="pl-curtain pl-curtain-b" />
      <div className="pl-inner">
        <div className="pl-welcome">
          <span className="pl-rule" />
          <span>WELCOME</span>
          <span className="pl-rule" />
        </div>
        <div className="pl-name" aria-label="BHAVYA.">
          {name.split('').map((ch, i) => (
            <span className="char-wrap" key={i}>
              <span className={`char ${ch === '.' ? 'char-dot' : ''}`}>{ch}</span>
            </span>
          ))}
        </div>
        <div className="pl-role">SOFTWARE DEVELOPER</div>
        <div className="pl-init">
          INITIALIZING<span className="pl-dots"><i>.</i><i>.</i><i>.</i></span>
        </div>
      </div>
    </div>
  )
}

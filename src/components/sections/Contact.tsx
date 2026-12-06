import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useScene } from '@/hooks/useScene'
import './Contact.css'

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const [msg, setMsg] = useState('')

  useScene({
    ref: root,
    start: 'top 78%',
    buildIn: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.contact-left > *', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, clearProps: 'transform' }, 0)
        .fromTo('.contact-form', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, clearProps: 'transform' }, 0.12)

      return tl
    },
    buildOut: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.35 } })

      tl.to('.contact-left > *', { autoAlpha: 0, y: -14, stagger: 0.05, duration: 0.3 }, 0)
        .to('.contact-form', { autoAlpha: 0, y: -18 }, 0.04)

      return tl
    },
  })

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="wrap contact-grid">
        <div className="contact-left">
          <div className="eyebrow">Let's Connect</div>
          <h2 className="contact-title">Let's build something <span className="u-accent">meaningful.</span></h2>
          <p className="contact-desc">Have an idea, a project, or just want to connect? Feel free to reach out. I'm always open to discussing new opportunities and creative work.</p>
          <div className="contact-meta">
            <div className="contact-meta-label">BHAVYA / AVAILABLE FOR NEW PROJECTS</div>
            <div className="contact-mail">
              <span className="mail-icon" aria-hidden>✉</span>
              <a href="mailto:bhavayagoyal07@gmail.com">bhavayagoyal07@gmail.com</a>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <h3>Tell me about your idea.</h3>
          <p className="form-sub">Fill in the details below and I'll get back to you.</p>

          <div className="form-row">
            <label className="field">
              <span>First name</span>
              <input placeholder="Your first name" name="firstName" autoComplete="given-name" />
            </label>
            <label className="field">
              <span>Last name</span>
              <input placeholder="Your last name" name="lastName" autoComplete="family-name" />
            </label>
          </div>

          <label className="field">
            <span>Email</span>
            <input type="email" placeholder="your@email.com" name="email" autoComplete="email" />
          </label>

          <label className="field">
            <span>Message</span>
            <textarea
              placeholder="Tell me what you're thinking..."
              name="message"
              rows={5}
              maxLength={1000}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
            />
            <span className="char-count">{msg.length} / 1000</span>
          </label>

          <div className="form-foot">
            <span className="reply-note">USUALLY REPLIES VIA EMAIL</span>
            <button type="submit" className="btn btn-primary">SEND MESSAGE <span aria-hidden>→</span></button>
          </div>
        </form>
      </div>
    </section>
  )
}

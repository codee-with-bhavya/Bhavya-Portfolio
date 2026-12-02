import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden>B</span>
          <div>
            <div className="footer-name">BHAVYA<span className="dot">.</span></div>
            <div className="footer-role">SOFTWARE DEVELOPER</div>
          </div>
        </div>

        <div className="footer-center">
          <div className="footer-label">BHAVYA / PORTFOLIO</div>
          <div className="footer-copy">© 2026 BHAVYA GOYAL. ALL RIGHTS RESERVED.</div>
        </div>

        <div className="footer-right">
          <div className="footer-links">
            <a href="https://github.com/codee-with-bhavya" target="_blank" rel="noreferrer">GITHUB</a>
            <a href="https://www.linkedin.com/in/bhavya-goyal-053587287/" target="_blank" rel="noreferrer">LINKEDIN</a>
            <a href="mailto:bhavayagoyal07@gmail.com">EMAIL</a>
          </div>
          <a className="back-top" href="#home">BACK TO TOP <span aria-hidden>↑</span></a>
        </div>
      </div>
    </footer>
  )
}

import { ArrowUpRight, BriefcaseBusiness, Camera } from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Evolution', href: '#evolution' },
  { label: 'Technology', href: '#technology' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="brand footer-brand" href="#home">
              <span className="brand-mark" aria-hidden="true">C</span>
              <span>CYBORG<span className="brand-period">.</span></span>
            </a>
            <p>THE FUTURE IS NO LONGER HUMAN.</p>
          </div>
          <div className="footer-nav-block">
            <span className="footer-label">NAVIGATE</span>
            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a href={link.href} key={link.label}>{link.label}</a>
              ))}
            </nav>
          </div>
          <div className="footer-connect">
            <span className="footer-label">CONNECT WITH THE FUTURE</span>
            <a href="mailto:hello@cyborg.future" className="footer-email">
              hello@cyborg.future <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <div className="social-links">
              <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
                <Camera size={16} strokeWidth={1.5} />
              </a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2089 CYBORG LABS. ALL RIGHTS RESERVED.</span>
          <span className="footer-bottom-right"><span className="status-light" /> BUILT FOR THE NEXT</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer

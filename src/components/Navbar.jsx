import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Evolution', href: '#evolution' },
  { label: 'Technology', href: '#technology' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Cyborg home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>CYBORG<span className="brand-period">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`nav-content${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
          <div className="nav-links">
            {links.map((link, index) => (
              <a href={link.href} key={link.label} onClick={closeMenu}>
                <span className="nav-index">0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </div>
          <a className="nav-cta" href="#technology" onClick={closeMenu}>
            <span>Enter the future</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

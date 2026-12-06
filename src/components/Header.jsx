import { useState } from 'react'
import Arrow from './Arrow.jsx'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="nav-wrap">
      <a className="wordmark" href="#top" aria-label="dLightsDev home">
        <img className="wordmark-mark" src={`${import.meta.env.BASE_URL}light-logo.png`} alt="dLightsDev" />
        <span>dLightsDev</span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="sr-only">Toggle navigation</span>
        <span />
        <span />
      </button>

      <nav id="main-navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <Arrow /></a>
      </nav>
    </header>
  )
}

export default Header

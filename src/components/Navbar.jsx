import { useState, useEffect, useRef } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#hero',         label: 'Home' },
    { href: '#products',     label: 'Products' },
    { href: '#features',     label: 'Fitur' },
    { href: '#gallery',      label: 'Galeri' },
    { href: '#custom',       label: 'Custom Order' },
    { href: '#contact',      label: 'Kontak' },
  ]

  return (
    <nav className="navbar" style={{ boxShadow: scrolled ? '0 4px 24px rgba(200,130,160,.22)' : undefined }}>
      <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="brand-icon">🎀</span>
        <span className="brand-text">CHARMX</span>
      </div>

      <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
        <span /><span /><span />
      </button>

      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

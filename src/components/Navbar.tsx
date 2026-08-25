import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/programs', label: 'Programs' },
  { to: '/about', label: 'About' },
  { to: '/resources', label: 'Resources' },
  { to: '/news', label: 'News' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-subtle bg-bg-primary/95 shadow-gold backdrop-blur-md'
          : 'bg-bg-primary/80 backdrop-blur-sm'
      }`}
    >
      <nav className="page-container flex items-center justify-between px-5 py-4 md:px-8 lg:px-12">
        <Link to="/" className="group flex flex-col items-start">
          <span className="font-label text-sm font-semibold tracking-[0.25em] text-accent-gold transition-colors group-hover:text-accent-cream md:text-base">
            THEOSLOGOS
          </span>
          <span className="font-label text-[0.55em] tracking-[0.35em] text-accent-cream">
            INSTITUTE
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `font-label text-xs uppercase tracking-[0.15em] transition-colors ${
                  isActive ? 'text-accent-gold' : 'text-text-secondary hover:text-accent-cream'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/admissions" className="btn-gold px-5 py-2.5">
            Apply Now
          </Link>
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-accent-gold transition-transform duration-300 ${
              menuOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-accent-gold transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-accent-gold transition-transform duration-300 ${
              menuOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-subtle bg-bg-secondary transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `py-3 font-label text-xs uppercase tracking-[0.15em] transition-colors ${
                  isActive ? 'text-accent-gold' : 'text-text-secondary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/admissions" className="btn-gold mt-2 text-center">
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  )
}

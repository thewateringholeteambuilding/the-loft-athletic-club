import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Schedule', path: '/schedule' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 bg-bone border-b-[3px] border-ink">
      <nav
        aria-label="Main navigation"
        className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3"
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="font-bold text-xl uppercase tracking-tight">
            The Loft
          </span>
          <span className="kicker text-[10px] hidden sm:inline">Athletic Club</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`px-3 py-2 font-semibold text-sm uppercase tracking-wide transition-all duration-150 ${
                  location.pathname === link.path
                    ? 'bg-ink text-white'
                    : 'hover:bg-ink/5'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              className="ml-2 px-4 py-2 bg-red text-white font-bold text-sm uppercase border-[3px] border-ink shadow-card hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-elevated transition-all duration-150"
            >
              Try a Class
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 border-[3px] border-ink"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`w-5 h-0.5 bg-ink transition-transform duration-150 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-ink transition-opacity duration-150 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-ink transition-transform duration-150 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t-[3px] border-ink bg-bone">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.path} className="border-b border-ink/20">
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-3 font-semibold uppercase text-sm ${
                    location.pathname === link.path ? 'bg-ink text-white' : ''
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="p-4">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center px-4 py-3 bg-red text-white font-bold uppercase border-[3px] border-ink shadow-card"
              >
                Try a Class
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink text-white border-t-[3px] border-ink">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h3 className="font-bold text-xl uppercase tracking-tight mb-3">
            The Loft Athletic Club
          </h3>
          <p className="text-white/70 text-sm leading-relaxed">
            Lift heavy. Move fast. Show up for yourself.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-mono text-yellow text-xs uppercase tracking-wider mb-3">
            Pages
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-yellow transition-colors duration-150">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow transition-colors duration-150">
                About
              </Link>
            </li>
            <li>
              <Link to="/programs" className="hover:text-yellow transition-colors duration-150">
                Programs
              </Link>
            </li>
            <li>
              <Link to="/schedule" className="hover:text-yellow transition-colors duration-150">
                Schedule
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow transition-colors duration-150">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/legal" className="hover:text-yellow transition-colors duration-150">
                Privacy & Terms
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-mono text-yellow text-xs uppercase tracking-wider mb-3">
            Visit Us
          </h4>
          <address className="not-italic text-sm text-white/70 space-y-2">
            <p>1130 Donald Lee Hollowell Pkwy NW</p>
            <p>Atlanta, GA 30318</p>
            <p>
              <a
                href="tel:+14047323975"
                className="text-white hover:text-yellow transition-colors duration-150"
              >
                (404) 732-3975
              </a>
            </p>
          </address>
          <div className="mt-4 text-sm text-white/70">
            <p>Mon-Fri: 5:00 AM - 10:00 PM</p>
            <p>Sat: 7:00 AM - 8:00 PM</p>
            <p>Sun: 8:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 py-4 text-center text-xs text-white/50">
        <p>&copy; {new Date().getFullYear()} The Loft Athletic Club. All rights reserved.</p>
      </div>
    </footer>
  )
}

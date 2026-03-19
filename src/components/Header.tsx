import { Link, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { location } = useRouterState()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e8ddd0]" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.05)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span className="text-2xl" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, color: '#0a0a0a', letterSpacing: '0.02em' }}>
              Modest<span style={{ color: '#c9a96e' }}>Flow</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link text-sm tracking-wider uppercase font-medium no-underline ${
                  isActive(link.to)
                    ? 'text-[#c9a96e]'
                    : 'text-[#0a0a0a] hover:text-[#c9a96e]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/shop"
              className="px-5 py-2 text-sm tracking-wider uppercase font-medium bg-[#0a0a0a] text-white no-underline transition-all duration-200 hover:bg-[#c9a96e]"
              style={{ letterSpacing: '0.08em' }}
            >
              Shop Now
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-[#0a0a0a]"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#e8ddd0] animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`text-sm tracking-wider uppercase font-medium no-underline py-2 border-b border-[#f5f0eb] ${
                  isActive(link.to) ? 'text-[#c9a96e]' : 'text-[#0a0a0a]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/shop"
              onClick={() => setMenuOpen(false)}
              className="px-5 py-3 text-sm tracking-wider uppercase font-medium bg-[#0a0a0a] text-white text-center no-underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

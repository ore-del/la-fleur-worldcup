'use client'

import { useEffect, useState } from 'react'

export default function NavClient() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Work', 'Services', 'About', 'Contact']

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500"
      style={{ backgroundColor: scrolled ? 'rgba(14,13,11,0.92)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none' }}
    >
      <nav className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="text-[#ede8e0] font-bold tracking-tight text-lg"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Be Seen Studio
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-[#7c7568] hover:text-[#ede8e0] text-sm tracking-[0.08em] uppercase transition-colors duration-200"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-5 py-2.5 border border-[#c9a96e] text-[#c9a96e] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#c9a96e] hover:text-[#0e0d0b] transition-colors duration-300"
        >
          Start a Project
        </a>

        <button
          onClick={() => setMenuOpen(v => !v)}
          className="md:hidden text-[#ede8e0] w-8 h-8 flex flex-col justify-center gap-1.5"
          aria-label="Toggle menu"
        >
          <span className={`block h-px bg-[#ede8e0] transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px bg-[#ede8e0] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px bg-[#ede8e0] transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-[#0e0d0b] border-t border-[#1e1d1a] px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-[#ede8e0] text-base tracking-[0.06em] uppercase"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-6 py-3 bg-[#c9a96e] text-[#0e0d0b] text-sm tracking-[0.1em] uppercase font-semibold"
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  )
}

import { useState } from 'react'
import { NAV_PAGES } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-lg tracking-wide">
          LANDO<span className="text-papaya">NORRIS</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-wider text-white/80">
          {NAV_PAGES.map((p) => (
            <a key={p.label} href={p.href} className="hover:text-papaya transition-colors">
              {p.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-1 px-5 pb-5 text-sm uppercase tracking-wider text-white/80">
          {NAV_PAGES.map((p) => (
            <a
              key={p.label}
              href={p.href}
              onClick={() => setOpen(false)}
              className="py-2 border-b border-white/10 hover:text-papaya"
            >
              {p.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

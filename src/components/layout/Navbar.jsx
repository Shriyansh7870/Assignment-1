import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '../ui/index.js'

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#creators', label: 'Creators' },
  { href: '#brands', label: 'For brands' },
]

export default function Navbar({ onSignIn }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1160px] items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2 text-base font-bold">
          <span aria-hidden className="size-5 rounded-md bg-dash-ink" />
          Creators.app
        </a>

        <nav className="hidden gap-8 font-medium text-muted md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={onSignIn}>
            Sign In
          </Button>
          <Button onClick={onSignIn} className="hidden sm:inline-flex">
            Get Started
          </Button>
          <button
            type="button"
            className="p-2 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line px-5 py-2 font-medium md:hidden">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-2.5" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

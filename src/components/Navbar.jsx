import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site, nav } from '../data/site'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="font-display text-xl font-bold">{site.name}</a>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 py-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:py-0`}>
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-white/70 hover:text-white">{n}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="btn primary">Hire Me</a>
        </div>
      </nav>
    </header>
  )
}

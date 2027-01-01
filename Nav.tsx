import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
const links = ['About', 'Skills', 'Projects', 'Research', 'Education', 'Experience', 'Achievements', 'GitHub', 'Contact']
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState(() => { try { return localStorage.theme === 'light' } catch { return false } })
  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    try { localStorage.theme = light ? 'light' : 'dark' } catch { /* storage blocked */ }
  }, [light])
  return (
    <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#top" className="font-bold">Sahin Alam</a>
        <div className="order-2 flex gap-2 lg:order-3">
          <button className="btn !p-2" aria-label="Toggle theme" onClick={() => setLight(!light)}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
          <button className="btn !p-2 lg:!hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
        <ul className={`${open ? 'flex' : 'hidden'} muted order-3 w-full flex-col gap-3 py-3 text-sm lg:order-2 lg:flex lg:w-auto lg:flex-row lg:py-0`}>
          {links.map(l => <li key={l}><a className="hover:text-[var(--accent)]" href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}

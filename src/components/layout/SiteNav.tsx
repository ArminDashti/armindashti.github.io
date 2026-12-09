import { useEffect, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { CommandPalette } from '@/components/CommandPalette'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Work' },
  { to: '/cv', label: 'CV' },
  { to: '/who-am-i', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

export function SiteNav() {
  const { pathname } = useLocation()
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const open = openForPath === pathname

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((value) => !value)
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link to="/" className="brand" aria-label="Armin Dashti — home">
          <span className="brand__mark" aria-hidden="true">
            <b>A</b>D
          </span>
          <span className="brand__name">
            armin.dashti
            <span className="brand__path">/ engineer</span>
          </span>
        </Link>

        <nav id="primary-nav" className="nav" data-open={open} aria-label="Primary">
          {links.map(({ to, label, end }, index) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              data-index={String(index + 1).padStart(2, '0')}
              className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
              onClick={() => setOpenForPath(null)}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="palette-trigger"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette"
            aria-haspopup="dialog"
          >
            <Search aria-hidden="true" />
            <span>Jump to…</span>
            <kbd className="kbd">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenForPath(open ? null : pathname)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  )
}

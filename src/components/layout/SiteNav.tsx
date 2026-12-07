import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Work' },
  { to: '/cv', label: 'CV' },
  { to: '/who-am-i', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function SiteNav() {
  const { pathname } = useLocation()
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const open = openForPath === pathname

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link to="/" className="brand" aria-label="Armin Dashti — home">
          <span className="brand__mark" aria-hidden="true">
            AD
          </span>
          <span className="brand__name">
            Armin Dashti <span>/ engineer</span>
          </span>
        </Link>

        <nav id="primary-nav" className="nav" data-open={open} aria-label="Primary">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
              onClick={() => setOpenForPath(null)}
            >
              {label}
            </NavLink>
          ))}
        </nav>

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
    </header>
  )
}

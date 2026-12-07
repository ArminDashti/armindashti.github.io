import { Link } from 'react-router-dom'

import { profile } from '@/content/profile'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div>
          <Link to="/" className="brand" aria-label="Armin Dashti — home">
            <span className="brand__mark" aria-hidden="true">
              AD
            </span>
            <span className="brand__name">Armin Dashti</span>
          </Link>
          <p className="site-footer__meta" style={{ marginTop: '0.6rem' }}>
            <span>© {year} Armin Dashti</span>
            <span>{profile.location}</span>
            <span>Built with React &amp; Vite</span>
          </p>
        </div>

        <nav className="site-footer__links" aria-label="Elsewhere">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.cursor} target="_blank" rel="noopener noreferrer">
            Cursor
          </a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  )
}

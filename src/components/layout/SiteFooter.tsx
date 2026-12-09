import { profile } from '@/content/profile'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p className="statusbar">
          <span className="statusbar__item">
            <span className="statusbar__dot" aria-hidden="true" />
            main
          </span>
          <span className="statusbar__sep" aria-hidden="true">
            ·
          </span>
          <span className="statusbar__item">© {year} Armin Dashti</span>
          <span className="statusbar__sep" aria-hidden="true">
            ·
          </span>
          <span className="statusbar__item">
            {profile.location} · UTC+3:30
          </span>
          <span className="statusbar__sep" aria-hidden="true">
            ·
          </span>
          <span className="statusbar__item">react / vite</span>
          <span className="statusbar__sep" aria-hidden="true">
            ·
          </span>
          <span className="statusbar__item">UTF-8 · LF</span>
        </p>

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

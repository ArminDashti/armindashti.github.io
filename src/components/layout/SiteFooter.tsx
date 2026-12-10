import { profile } from '@/content/profile'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p className="m-0">
          © {year} Armin Dashti · {profile.location}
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
        </nav>
      </div>
    </footer>
  )
}

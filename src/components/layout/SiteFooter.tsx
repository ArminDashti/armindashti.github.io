import { Github, Linkedin, Mail } from 'lucide-react'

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
          <a href={`mailto:${profile.email}`}>
            <Mail className="size-4" aria-hidden="true" />
            Email
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            <Github className="size-4" aria-hidden="true" />
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin className="size-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a href={profile.links.cursor} target="_blank" rel="noopener noreferrer">
            <img src="/icons/cursor.svg" alt="" width={16} height={16} />
            Cursor
          </a>
          <a href={profile.links.x} target="_blank" rel="noopener noreferrer">
            <img src="/icons/x.svg" alt="" width={14} height={14} />
            X
          </a>
        </nav>
      </div>
    </footer>
  )
}

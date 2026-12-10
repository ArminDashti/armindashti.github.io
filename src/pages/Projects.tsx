import { ArrowUpRight, Github } from 'lucide-react'

import { SkillChips } from '@/components/SkillChips'
import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { usePageMeta } from '@/lib/usePageMeta'

export function Projects() {
  usePageMeta({
    title: 'Work',
    description: 'Selected public repositories and side projects by Armin Dashti.',
  })

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="kicker">Work</p>
          <h1 className="display page-head__title mt-4">Selected work</h1>
        </div>
        <p className="measure text-[var(--text-soft)] lg:pb-2">
          Public repositories, side projects, and experiments. Mostly full-stack tools with a
          tendency toward AI, networks, and automation.
        </p>
      </header>

      <section className="section" aria-labelledby="projects-list">
        <div className="section__head">
          <h2 id="projects-list" className="section__title">
            Repositories
          </h2>
          <span className="label">
            {projects.length} public · GitHub / ArminDashti
          </span>
        </div>

        <ul className="card-grid">
          {projects.map((project) => (
            <li key={project.name}>
              <article className="card">
                <div className="card__top">
                  <a
                    href={project.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} on GitHub`}
                    className="card__arrow"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>

                <h3 className="card__title">{project.name}</h3>
                <p className="card__desc">{project.description}</p>

                <div className="card__links">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card__link"
                    >
                      <Github aria-hidden="true" />
                      <span>{link.label.replace('github.com/ArminDashti/', '')}</span>
                    </a>
                  ))}
                </div>

                <div className="card__foot">
                  <SkillChips skills={project.skills} label={`${project.name} technologies`} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="callout">
        <div>
          <p className="label">More to see</p>
          <p className="mt-1.5 text-[var(--text-soft)]">
            Every public repository lives on the GitHub organization.
          </p>
        </div>
        <Button asChild variant="outline">
          <a href={profile.links.githubOrg} target="_blank" rel="noopener noreferrer">
            <Github aria-hidden="true" /> github.com/ArminDashti
          </a>
        </Button>
      </section>
    </div>
  )
}

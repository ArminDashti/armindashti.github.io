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
    <div className="space-y-14">
      <header className="grid gap-6 border-b border-[var(--border)] pb-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <p className="label label--accent">02 / Work</p>
          <h1
            className="display mt-3"
            style={{ fontSize: 'clamp(2.75rem, 6.5vw, 5rem)' }}
          >
            Selected{" "}
            <br />
            work<span className="accent-dot">.</span>
          </h1>
        </div>
        <p className="measure text-[var(--text-soft)] lg:pb-2">
          Public repositories, side projects, and experiments. Mostly full-stack tools with a
          tendency toward AI, networks, and automation.
        </p>
      </header>

      <section aria-labelledby="projects-list">
        <div className="rule-heading">
          <h2 id="projects-list" className="label">
            {projects.length} repositories
          </h2>
          <span className="label">GitHub / ArminDashti</span>
        </div>

        <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.name} className="flex">
              <article className="group panel flex w-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)]">
                <div className="flex items-start justify-between gap-4">
                  <span className="index-num">/{String(index + 1).padStart(2, '0')}</span>
                  <a
                    href={project.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} on GitHub`}
                    className="inline-flex size-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--text-muted)] no-underline transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>

                <h3 className="heading mt-5 text-2xl">{project.name}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[var(--text-soft)]">
                  {project.description}
                </p>

                <div className="mt-5 space-y-1.5">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-[family-name:var(--font-display)] text-xs text-[var(--text-muted)] no-underline transition hover:text-[var(--accent-soft)]"
                    >
                      <Github className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{link.label.replace('github.com/ArminDashti/', '')}</span>
                    </a>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <SkillChips skills={project.skills} label={`${project.name} technologies`} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel flex flex-col items-start justify-between gap-5 p-7 sm:flex-row sm:items-center">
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

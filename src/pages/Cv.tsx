import { ArrowUpRight, Mail, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'

import { SkillChips } from '@/components/SkillChips'
import { ThemeLogo } from '@/components/ThemeLogo'
import { Button } from '@/components/ui/button'
import { jobs } from '@/content/jobs'
import { profile } from '@/content/profile'
import { techGroups } from '@/content/tech'
import { usePageMeta } from '@/lib/usePageMeta'

export function Cv() {
  usePageMeta({
    title: 'CV',
    description: `Experience of Armin Dashti — ${profile.experienceSummary} across software and AI engineering.`,
  })

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="kicker">03 / CV</p>
          <h1 className="display page-head__title mt-4">
            Experience<span className="accent-dot">.</span>
          </h1>
          <p className="measure mt-5 text-[var(--text-soft)]">
            {profile.experienceSummary} across software engineering and applied AI — from industrial
            business systems to production computer vision.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 lg:justify-end">
            <div>
              <dt className="label">Roles</dt>
              <dd className="mono m-0 text-xl font-bold">{jobs.length}</dd>
            </div>
            <div>
              <dt className="label">Disciplines</dt>
              <dd className="mono m-0 text-xl font-bold">2</dd>
            </div>
            <div>
              <dt className="label">Graduated</dt>
              <dd className="mono m-0 text-xl font-bold">{profile.education.dates.slice(-4)}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-2 print:hidden">
            <Button type="button" size="sm" variant="outline" onClick={() => window.print()}>
              <Printer aria-hidden="true" /> Save as PDF
            </Button>
            <Button asChild size="sm" variant="ghost">
              <Link to="/contact">
                <Mail aria-hidden="true" /> Contact
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="roles-heading">
        <div className="section__head">
          <h2 id="roles-heading" className="section__title">
            <span className="index-num">01</span> Professional experience
          </h2>
          <span className="label">Newest first</span>
        </div>

        <ol className="timeline">
          {jobs.map((job) => (
            <li key={`${job.company}-${job.dates}`} className="timeline__item">
              <div>
                <p className="timeline__date">{job.dates}</p>
                <p
                  className={`timeline__tenure${job.tenureMuted ? ' timeline__tenure--muted' : ''}`}
                >
                  {job.tenure}
                </p>
              </div>

              <article>
                <div className="flex items-start gap-4">
                  <ThemeLogo src={job.logo} alt={job.company} size={48} />
                  <div className="min-w-0">
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="mt-1 text-[0.95rem] text-[var(--text-soft)]">
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="no-underline transition-colors hover:text-[var(--accent-soft)]"
                        >
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{job.place}</p>
                  </div>
                </div>

                <ul className="timeline__bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet.title} className="timeline__bullet">
                      <span>
                        <span className="font-semibold text-[var(--text)]">{bullet.title}</span>
                        {bullet.desc}
                      </span>
                    </li>
                  ))}
                </ul>

                <SkillChips
                  skills={job.skills}
                  label={`${job.company} technologies`}
                  className="mt-5"
                />
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="tech-heading">
        <div className="section__head">
          <h2 id="tech-heading" className="section__title">
            <span className="index-num">02</span> Technologies
          </h2>
          <span className="label">{techGroups.length} groups</span>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {techGroups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-3 flex items-baseline justify-between gap-3 border-b border-[var(--border)] pb-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text)]">
                {group.label}
                <span className="text-[0.75rem] font-medium text-[var(--text-muted)]">
                  {String(group.skills.length).padStart(2, '0')}
                </span>
              </h3>
              <SkillChips skills={group.skills} />
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="education-heading">
        <div className="section__head">
          <h2 id="education-heading" className="section__title">
            <span className="index-num">03</span> Education
          </h2>
        </div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <ThemeLogo src={profile.education.logo} alt={profile.education.school} size={52} />
            <div>
              <h3 className="heading text-lg">{profile.education.degree}</h3>
              <p className="mt-0.5 text-[var(--text-soft)]">{profile.education.school}</p>
            </div>
          </div>
          <p className="mono text-sm text-[var(--text-muted)]">{profile.education.dates}</p>
        </div>
      </section>

      <section className="callout">
        <p className="m-0 text-[var(--text-soft)]">Want the full picture, or a conversation?</p>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--accent)] no-underline transition-colors hover:text-[var(--accent-soft)]"
        >
          {profile.email}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  )
}

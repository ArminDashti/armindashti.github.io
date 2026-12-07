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
    <div className="space-y-16">
      <header className="grid gap-8 border-b border-[var(--border)] pb-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
        <div>
          <p className="label label--accent">03 / CV</p>
          <h1 className="display mt-3" style={{ fontSize: 'clamp(2.75rem, 6.5vw, 5rem)' }}>
            Experience<span className="accent-dot">.</span>
          </h1>
          <p className="measure mt-5 text-[var(--text-soft)]">
            {profile.experienceSummary} across software engineering and applied AI — from
            industrial business systems to production computer vision.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 lg:justify-end">
            <div>
              <dt className="label">Roles</dt>
              <dd className="m-0 font-[family-name:var(--font-display)] text-xl font-bold">
                {jobs.length}
              </dd>
            </div>
            <div>
              <dt className="label">Disciplines</dt>
              <dd className="m-0 font-[family-name:var(--font-display)] text-xl font-bold">2</dd>
            </div>
            <div>
              <dt className="label">Graduated</dt>
              <dd className="m-0 font-[family-name:var(--font-display)] text-xl font-bold">
                {profile.education.dates.slice(-4)}
              </dd>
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

      <section aria-labelledby="roles-heading">
        <div className="rule-heading">
          <h2 id="roles-heading" className="label">
            Professional experience
          </h2>
          <span className="label">Newest first</span>
        </div>

        <ol className="m-0 list-none p-0">
          {jobs.map((job) => (
            <li
              key={`${job.company}-${job.dates}`}
              className="grid gap-5 border-b border-[var(--border)] py-8 last:border-b-0 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-8"
            >
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:block">
                <p className="m-0 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text)]">
                  {job.dates}
                </p>
                <p
                  className={`m-0 mt-0.5 font-[family-name:var(--font-display)] text-xs ${
                    job.tenureMuted ? 'text-[var(--text-muted)]' : 'text-[var(--accent)]'
                  }`}
                >
                  {job.tenure}
                </p>
              </div>

              <article>
                <div className="flex items-start gap-4">
                  <ThemeLogo src={job.logo} alt={job.company} size={48} />
                  <div className="min-w-0">
                    <h3 className="heading text-xl leading-snug">{job.role}</h3>
                    <p className="mt-0.5 text-[0.95rem] text-[var(--text-soft)]">
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="no-underline hover:text-[var(--accent-soft)]"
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

                <ul className="mt-5 m-0 list-none space-y-2.5 p-0">
                  {job.bullets.map((bullet) => (
                    <li key={bullet.title} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-2 leading-relaxed">
                      <span
                        className="mt-[0.62rem] block size-1.5 rounded-[1px] bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <p className="m-0 text-[0.95rem] text-[var(--text-soft)]">
                        <span className="font-semibold text-[var(--text)]">{bullet.title}</span>
                        <span>{bullet.desc}</span>
                      </p>
                    </li>
                  ))}
                </ul>

                <SkillChips skills={job.skills} label={`${job.company} technologies`} className="mt-5" />
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="tech-heading">
        <div className="rule-heading">
          <h2 id="tech-heading" className="label">
            Technologies
          </h2>
          <span className="label">{techGroups.length} groups</span>
        </div>

        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          {techGroups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-3 flex items-baseline justify-between gap-3 border-b border-[var(--border)] pb-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text)]">
                {group.label}
                <span className="text-[0.65rem] font-medium text-[var(--text-muted)]">
                  {String(group.skills.length).padStart(2, '0')}
                </span>
              </h3>
              <SkillChips skills={group.skills} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="education-heading">
        <div className="rule-heading">
          <h2 id="education-heading" className="label">
            Education
          </h2>
        </div>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <ThemeLogo
              src={profile.education.logo}
              alt={profile.education.school}
              size={52}
            />
            <div>
              <h3 className="heading text-lg">{profile.education.degree}</h3>
              <p className="mt-0.5 text-[var(--text-soft)]">{profile.education.school}</p>
            </div>
          </div>
          <p className="font-[family-name:var(--font-display)] text-sm text-[var(--text-muted)]">
            {profile.education.dates}
          </p>
        </div>
      </section>

      <section className="panel flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <p className="m-0 text-[var(--text-soft)]">
          Want the full picture, or a conversation?
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--accent)] no-underline hover:text-[var(--accent-soft)]"
        >
          {profile.email}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </section>
    </div>
  )
}

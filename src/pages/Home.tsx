import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { SkillChips } from '@/components/SkillChips'
import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { techGroups } from '@/content/tech'
import { usePageMeta } from '@/lib/usePageMeta'

const featuredNames = ['asip', 'netvan', 'lexmora']
const featured = featuredNames
  .map((name) => projects.find((project) => project.name === name))
  .filter((project): project is (typeof projects)[number] => Boolean(project))

const stats = [
  { value: '4+', unit: 'yrs', label: 'In production' },
  { value: '4', unit: 'roles', label: 'Across companies' },
  { value: '6', unit: 'repos', label: 'Public on GitHub' },
  { value: '2', unit: 'tracks', label: 'AI & web' },
]

const focus = [
  {
    index: '01',
    title: 'Applied AI',
    body: 'Computer vision, forecasting, face recognition, and agentic tooling that reaches production.',
  },
  {
    index: '02',
    title: 'Product engineering',
    body: '.NET services and Vue interfaces for ERP, academy, and event platforms.',
  },
  {
    index: '03',
    title: 'AI-native delivery',
    body: 'Cursor, Claude Code, and MCP woven into everyday engineering — not bolted on.',
  },
]

export function Home() {
  usePageMeta({
    title: 'Software Engineer & AI Engineer',
    description: profile.description,
  })

  return (
    <div className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <div className="hero__meta">
            <span className="status">
              <span className="status__dot" aria-hidden="true" />
              Currently at Daroupakhsh
            </span>
            <span className="label">{profile.location} · UTC+3:30</span>
          </div>

          <p className="kicker mt-8">Software engineer / AI engineer</p>
          <h1 id="hero-title" className="display hero__title">
            Armin
            <br />
            Dashti
            <span className="caret" aria-hidden="true" />
          </h1>

          <p className="hero__lede measure">
            I build production software with .NET and Vue, and ship AI systems — computer vision,
            data pipelines, and agentic tooling.
          </p>

          <div className="hero__actions">
            <Button asChild size="lg">
              <Link to="/projects">
                View work <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/cv">Read CV</Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>

        <figure className="portrait justify-self-start lg:justify-self-end">
          <div className="portrait__frame">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={800}
              className="portrait__img"
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = profile.photoFallback
              }}
            />
          </div>
          <figcaption className="portrait__meta">
            <span>Portrait</span>
            <em>Tehran, IR</em>
          </figcaption>
        </figure>
      </section>

      <section aria-label="Career at a glance">
        <dl className="stat-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <dt className="stat__label">{stat.label}</dt>
              <dd className="stat__value">
                {stat.value}
                <em> {stat.unit}</em>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-labelledby="focus-heading">
        <div className="section__head">
          <h2 id="focus-heading" className="section__title">
            <span className="index-num">01</span> How I work
          </h2>
          <span className="label">Three things I care about</span>
        </div>
        <ul className="row-list">
          {focus.map((item) => (
            <li key={item.index} className="row">
              <span className="row__index">/{item.index}</span>
              <h3 className="row__title">{item.title}</h3>
              <p className="row__body">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="section__head">
          <h2 id="featured-heading" className="section__title">
            <span className="index-num">02</span> Selected work
          </h2>
          <Link to="/projects" className="link-arrow">
            All projects <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <ul className="m-0 list-none border-t border-[var(--border)] p-0">
          {featured.map((project, index) => (
            <li key={project.name}>
              <a
                href={project.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-3 border-b border-[var(--border)] py-6 no-underline transition-colors hover:bg-[var(--bg-elevated)] sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:items-start sm:px-3"
              >
                <span className="row__index">/{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h3 className="heading text-xl transition-colors group-hover:text-[var(--accent-soft)]">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-[var(--text-soft)]">
                    {project.description}
                  </p>
                  <SkillChips
                    skills={project.skills.slice(0, 3)}
                    label={`${project.name} technologies`}
                    className="mt-3"
                  />
                </div>
                <ArrowUpRight
                  className="mt-1 hidden size-4 text-[var(--text-muted)] transition group-hover:text-[var(--accent)] sm:block"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="stack-heading">
        <div className="section__head">
          <h2 id="stack-heading" className="section__title">
            <span className="index-num">03</span> Toolkit
          </h2>
          <Link to="/cv" className="link-arrow">
            Full stack <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {techGroups.slice(0, 4).map((group) => (
            <div key={group.label}>
              <h3 className="label mb-2.5">{group.label}</h3>
              <SkillChips skills={group.skills.slice(0, 6)} />
            </div>
          ))}
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-heading">
        <p className="kicker">Next</p>
        <h2 id="cta-heading" className="display cta__title">
          Have something to build?
        </h2>
        <p className="measure mt-4 text-[var(--text-soft)]">
          For software and AI engineering work — full-time, contract, or an interesting side project
          — email is the fastest way to reach me.
        </p>
        <div className="cta__actions">
          <a href={`mailto:${profile.email}`} className="cta__email">
            {profile.email}
          </a>
          <Link to="/contact" className="link-arrow">
            All channels <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}

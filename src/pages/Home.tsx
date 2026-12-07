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
    <div className="space-y-20 sm:space-y-28">
      <section className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="status">
              <span className="status__dot" aria-hidden="true" />
              Currently at Daroupakhsh
            </span>
            <span className="label">{profile.location} · UTC+3:30</span>
          </div>

          <p className="label label--accent mt-9">Software engineer / AI engineer</p>
          <h1
            className="display mt-3"
            style={{ fontSize: 'clamp(3.2rem, 9vw, 6.5rem)' }}
          >
            Armin{" "}
            <br />
            Dashti<span className="accent-dot">.</span>
          </h1>

          <p className="measure mt-7 text-lg text-[var(--text-soft)] sm:text-xl">
            I build production software with .NET and Vue, and ship AI systems — computer vision,
            data pipelines, and agentic tooling.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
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

        <figure className="m-0 w-full max-w-[340px] justify-self-start lg:justify-self-end">
          <div className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
            <div
              className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
              aria-hidden="true"
            />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover grayscale-[0.15] transition duration-500 hover:grayscale-0"
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = profile.photoFallback
              }}
            />
            <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2">
              <span className="label">Portrait</span>
              <span className="label label--accent">Tehran, IR</span>
            </div>
          </div>
          <figcaption className="mt-2 flex items-center justify-between">
            <span className="label">Vibe coder</span>
            <span className="label">EST. 2017</span>
          </figcaption>
        </figure>
      </section>

      <section aria-label="Career at a glance">
        <dl className="stat-grid m-0">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <dt className="stat__label">{stat.label}</dt>
              <dd className="stat__value m-0">
                {stat.value}
                <em> {stat.unit}</em>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="focus-heading">
        <div className="rule-heading">
          <div>
            <p className="label label--accent">How I work</p>
            <h2 id="focus-heading" className="heading mt-2 text-2xl sm:text-3xl">
              Three things I care about
            </h2>
          </div>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {focus.map((item) => (
            <article key={item.index}>
              <p className="font-[family-name:var(--font-display)] text-xs text-[var(--accent)]">
                / {item.index}
              </p>
              <h3 className="heading mt-3 text-lg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-heading">
        <div className="rule-heading">
          <div>
            <p className="label label--accent">Selected work</p>
            <h2 id="featured-heading" className="heading mt-2 text-2xl sm:text-3xl">
              Things I&apos;ve shipped
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--text-soft)] no-underline hover:text-[var(--accent-soft)]"
          >
            All projects <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {featured.map((project, index) => (
            <a
              key={project.name}
              href={project.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="group panel flex flex-col p-5 no-underline transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)]"
            >
              <div className="flex items-start justify-between">
                <span className="index-num">/{String(index + 1).padStart(2, '0')}</span>
                <ArrowUpRight
                  className="size-4 text-[var(--text-muted)] transition group-hover:text-[var(--accent)]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="heading mt-6 text-xl">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                {project.description}
              </p>
              <div className="mt-auto pt-5">
                <SkillChips skills={project.skills.slice(0, 3)} label={`${project.name} technologies`} />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="stack-heading">
        <div className="rule-heading">
          <div>
            <p className="label label--accent">Toolkit</p>
            <h2 id="stack-heading" className="heading mt-2 text-2xl sm:text-3xl">
              What I build with
            </h2>
          </div>
          <Link
            to="/cv"
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--text-soft)] no-underline hover:text-[var(--accent-soft)]"
          >
            Full stack <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {techGroups.slice(0, 4).map((group) => (
            <div key={group.label}>
              <h3 className="label mb-2.5">{group.label}</h3>
              <SkillChips skills={group.skills.slice(0, 6)} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-7 sm:p-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,78,0,0.18), transparent 70%)' }}
          aria-hidden="true"
        />
        <p className="label label--accent">Next</p>
        <h2 id="cta-heading" className="display mt-3 text-4xl sm:text-5xl">
          Have something to build?
        </h2>
        <p className="measure mt-4 text-[var(--text-soft)]">
          For software and AI engineering work — full-time, contract, or an interesting side project
          — email is the fastest way to reach me.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text)] no-underline hover:text-[var(--accent-soft)]"
          >
            {profile.email}
          </a>
          <Link
            to="/contact"
            className="font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--accent)] no-underline hover:text-[var(--accent-soft)]"
          >
            All channels →
          </Link>
        </div>
      </section>
    </div>
  )
}

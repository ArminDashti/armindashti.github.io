import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { usePageMeta } from '@/lib/usePageMeta'

const EMAIL_USER = 'arminonline71'
const EMAIL_DOMAIN = ['gmail', 'com'].join('.')
const emailHref = `mailto:${EMAIL_USER}@${EMAIL_DOMAIN}`

const facts = [
  { label: 'Base', value: 'Tehran, Iran' },
  { label: 'Focus', value: 'AI agents & vibe coding' },
  { label: 'Now', value: 'Software Engineer, Daroupakhsh' },
  { label: 'Education', value: 'B.Sc. IT, Islamic Azad University' },
]

const interests = [
  'AI agents',
  'vibe coding',
  'coding',
  'cars',
  'movies',
  'politics',
  'military',
  'jet fighters',
  'aircraft',
]

export function WhoAmI() {
  usePageMeta({
    title: 'About Me',
    description:
      'About Armin Dashti — software engineer in Tehran building production software with AI agents and vibe coding.',
  })

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="kicker">About</p>
          <h1 className="display page-head__title mt-4">About Me</h1>
          <p className="mt-4 font-[family-name:var(--font-display)] text-sm text-[var(--text-soft)]">
            Armin Dashti — I build software by directing AI agents.
          </p>
        </div>
        <p className="measure text-[var(--text-soft)] lg:pb-2">
          Engineer by trade, builder by default. Curious about the part where it actually runs.
        </p>
      </header>

      <section
        aria-labelledby="bio-heading"
        className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14"
      >
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="portrait__frame">
            <img
              src="/about-me/armin.png"
              alt={`Portrait of ${profile.name}`}
              width={600}
              height={720}
              className="portrait__img aspect-[5/6]"
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = profile.photoFallback
              }}
            />
          </div>

          <dl className="fact-list mt-6">
            {facts.map((fact) => (
              <div key={fact.label} className="fact">
                <dt className="label">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 id="bio-heading" className="label">
            The short version
          </h2>
          <p className="mt-4 font-[family-name:var(--font-display)] text-xl leading-snug tracking-tight text-[var(--text)] sm:text-2xl">
            I&apos;m Armin Dashti — a software engineer who builds by directing AI coding agents,
            then reviewing everything like it matters. Because it has to run.
          </p>

          <div className="mt-6 flex flex-col gap-4 text-[var(--text-soft)]">
            <p className="measure m-0 leading-relaxed">
              My day job hasn&apos;t disappeared — it moved up a level. I shape intent with clarity
              and constraint: the architecture, the rules, the context an agent needs. Cursor,
              Claude Code, or Codex composes the implementation; I review the diff, run the tests,
              and ship only what remains worthy.
            </p>
            <p className="measure m-0 leading-relaxed">
              This site was written by AI agents — specifically Cursor — guided by Armin&apos;s
              intent, then tempered by his review until fit to ship. That loop — intent, agents,
              review, ship — is how I build now, from internal platforms to side projects.
            </p>
            <p className="measure m-0 leading-relaxed">
              I also build the tooling around the agents: MCP servers, automation hubs, and
              workflows that coordinate scripts and agents. Underneath it all is production
              engineering — .NET, Vue, Go, and PostgreSQL when I get to choose, computer vision
              when the problem demands it. Agents changed how fast I can build, not the standard
              it has to meet.
            </p>
          </div>

          <div className="mt-8 border-l border-[var(--accent-line)] bg-[var(--bg-elevated)] p-5">
            <p className="label">Interests</p>
            <p className="mt-2 m-0 font-[family-name:var(--font-display)] text-sm text-[var(--text-soft)]">
              {interests.join(' · ')}
            </p>
          </div>

          <div className="mt-6 border border-[var(--border)] p-5">
            <p className="label">Contact</p>
            <p className="mt-2 m-0 flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={emailHref}
                className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text)] no-underline hover:text-[var(--accent-soft)]"
              >
                arminonline71 [at] gmail [dot] com
              </a>
              <Link to="/contact" className="link-arrow">
                All channels <ArrowRight aria-hidden="true" />
              </Link>
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-5">
            <blockquote className="m-0 border-l border-[var(--border-strong)] pl-4 text-[var(--text-soft)] italic">
              “Beware the quiet man. For while others speak, he watches. While others act, he plans.
              And when they finally rest, he strikes.”
              <footer className="label mt-2 not-italic">— Anonymous</footer>
            </blockquote>
            <blockquote
              dir="rtl"
              lang="fa"
              className="m-0 border-r border-[var(--border-strong)] pr-4 text-right text-[var(--text-soft)] italic"
            >
              «از مرد خاموش برحذر باش. زیرا در حالی که دیگران سخن می‌گویند، او نظاره می‌کند. در حالی که
              دیگران عمل می‌کنند، او برنامه می‌ریزد. و هنگامی که سرانجام آرام می‌گیرند، او ضربه می‌زند.»
              <footer className="label mt-2 not-italic">— ناشناس</footer>
            </blockquote>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/cv">
                Full CV <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="expertise-heading">
        <div className="section__head">
          <h2 id="expertise-heading" className="section__title">
            Areas of expertise
          </h2>
          <span className="label">{profile.knowsAbout.length} areas</span>
        </div>

        <ul className="expertise-grid">
          {profile.knowsAbout.map((area) => (
            <li key={area} className="expertise">
              <strong>{area}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="callout">
        <div>
          <p className="label">Currently</p>
          <p className="mt-1.5 text-[var(--text-soft)]">
            Building internal platforms — increasingly with agents in the loop — at Daroupakhsh
            Distribution in Tehran.
          </p>
        </div>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-arrow"
        >
          See what I&apos;m building <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </div>
  )
}

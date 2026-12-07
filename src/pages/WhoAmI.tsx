import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { usePageMeta } from '@/lib/usePageMeta'

const facts = [
  { label: 'Base', value: 'Tehran, Iran' },
  { label: 'Focus', value: 'Software & applied AI' },
  { label: 'Now', value: 'Software Engineer, Daroupakhsh' },
  { label: 'Education', value: "B.Sc. IT, Islamic Azad University" },
]

export function WhoAmI() {
  usePageMeta({
    title: 'About',
    description: `About Armin Dashti — ${profile.jobTitle} based in Tehran.`,
  })

  return (
    <div className="space-y-16">
      <header className="border-b border-[var(--border)] pb-10">
        <p className="label label--accent">04 / About</p>
        <h1 className="display mt-3" style={{ fontSize: 'clamp(2.75rem, 7vw, 5.25rem)' }}>
          Engineer by trade,{" "}
          <br />
          builder by default<span className="accent-dot">.</span>
        </h1>
      </header>

      <section aria-labelledby="bio-heading" className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
            <div
              className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
              aria-hidden="true"
            />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={600}
              height={720}
              className="aspect-[5/6] w-full object-cover grayscale-[0.15] transition duration-500 hover:grayscale-0"
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = profile.photoFallback
              }}
            />
          </div>

          <dl className="mt-6 m-0 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="label">{fact.label}</dt>
                <dd className="m-0 text-right text-sm text-[var(--text-soft)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 id="bio-heading" className="label">
            The short version
          </h2>
          <p className="mt-4 font-[family-name:var(--font-display)] text-xl leading-snug tracking-tight text-[var(--text)] sm:text-2xl">
            I&apos;m Armin Dashti — a software engineer and AI engineer who likes the part where it
            actually runs.
          </p>

          <div className="mt-6 flex flex-col gap-4 text-[var(--text-soft)]">
            {profile.whoAmI.map((paragraph) => (
              <p key={paragraph} className="measure m-0 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
            <p className="label label--accent">Working style</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--text-soft)]">
              AI-native from the start: Cursor, Claude Code, Copilot, and MCP sit in the loop next to
              tests and review. .NET and Vue on the product side, Python and PyTorch when the problem
              needs perception.
            </p>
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

      <section aria-labelledby="expertise-heading">
        <div className="rule-heading">
          <h2 id="expertise-heading" className="label">
            Areas of expertise
          </h2>
          <span className="label">{profile.knowsAbout.length} areas</span>
        </div>

        <ul className="mt-6 grid list-none gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--border)] p-0 sm:grid-cols-2 lg:grid-cols-4">
          {profile.knowsAbout.map((area, index) => (
            <li key={area} className="bg-[var(--bg-elevated)] p-5">
              <span className="index-num block">/{String(index + 1).padStart(2, '0')}</span>
              <span className="mt-2 block font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text)]">
                {area}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
        <div>
          <p className="label">Currently</p>
          <p className="mt-1.5 text-[var(--text-soft)]">
            Building internal platforms at Daroupakhsh Distribution in Tehran.
          </p>
        </div>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--accent)] no-underline hover:text-[var(--accent-soft)]"
        >
          See what I&apos;m building →
        </a>
      </section>
    </div>
  )
}

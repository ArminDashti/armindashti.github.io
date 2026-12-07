import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, MapPin, Phone } from 'lucide-react'

import { profile } from '@/content/profile'
import { usePageMeta } from '@/lib/usePageMeta'

const channels = [
  {
    label: 'Location',
    value: profile.location,
    href: undefined as string | undefined,
    icon: MapPin,
    meta: 'On-site · hybrid · remote',
  },
  {
    label: 'Phone',
    value: profile.phoneDisplay,
    href: `tel:${profile.phoneTel}`,
    icon: Phone,
    meta: 'Weekdays, Tehran time',
  },
  {
    label: 'LinkedIn',
    value: 'in/armin-dashti',
    href: profile.links.linkedin,
    icon: Linkedin,
    meta: 'Professional profile',
  },
  {
    label: 'GitHub',
    value: 'ArminDashti',
    href: profile.links.github,
    icon: Github,
    meta: 'Code and repositories',
  },
  {
    label: 'Cursor',
    value: 'cursor.com/@armindashti',
    href: profile.links.cursor,
    icon: undefined,
    meta: 'AI-assisted workflow',
  },
] as const

export function Contact() {
  const [copied, setCopied] = useState(false)

  usePageMeta({
    title: 'Contact',
    description: `Contact Armin Dashti — ${profile.location}. Email, phone, LinkedIn, GitHub, and Cursor.`,
  })

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="space-y-14">
      <header>
        <p className="label label--accent">05 / Contact</p>
        <div className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <h1 className="display" style={{ fontSize: 'clamp(2.75rem, 6.5vw, 5rem)' }}>
            Let&apos;s talk<span className="accent-dot">.</span>
          </h1>
          <p className="measure text-[var(--text-soft)] lg:pb-2">
            For software and AI engineering work, contract projects, or conversations about agentic
            tooling. Email is the fastest way to reach me.
          </p>
        </div>
      </header>

      <section aria-labelledby="email-heading">
        <div className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-10">
          <div
            className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(245,78,0,0.16), transparent 70%)' }}
            aria-hidden="true"
          />
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <p id="email-heading" className="label">
              Email
            </p>
            <span className="status">
              <span className="status__dot" aria-hidden="true" />
              Currently at Daroupakhsh
            </span>
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="relative mt-5 inline-block break-all font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text)] no-underline hover:text-[var(--accent-soft)] sm:text-3xl md:text-4xl"
          >
            {profile.email}
          </a>

          <div className="relative mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-transparent px-3 py-2 font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--bg-hover)]"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-[var(--accent)]" aria-hidden="true" /> Copied
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" /> Copy address
                </>
              )}
            </button>
            <span className="text-xs text-[var(--text-muted)]" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="channels-heading">
        <div className="rule-heading">
          <h2 id="channels-heading" className="label">
            Other channels
          </h2>
          <span className="label">Direct</span>
        </div>

        <ul className="mt-6 grid list-none gap-3 p-0 sm:grid-cols-2">
          {channels.map((channel) => {
            const Icon = channel.icon
            const content = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-hover)] text-[var(--accent)]">
                  {Icon ? (
                    <Icon className="size-4" aria-hidden="true" />
                  ) : (
                    <img src="/icons/cursor.svg" alt="" width={16} height={16} />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="label block">{channel.label}</span>
                  <span className="block truncate text-[var(--text)]">{channel.value}</span>
                  <span className="block text-xs text-[var(--text-muted)]">{channel.meta}</span>
                </span>
              </>
            )

            return (
              <li key={channel.label} className={channel.label === 'Location' ? 'sm:col-span-2' : ''}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex min-h-14 items-center gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 no-underline transition duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-hover)]"
                  >
                    {content}
                    <ArrowUpRight
                      className="size-4 shrink-0 text-[var(--text-muted)] transition group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div className="flex min-h-14 items-center gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3">
                    {content}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section className="border-t border-[var(--border)] pt-8">
        <p className="measure m-0 text-sm leading-relaxed text-[var(--text-muted)]">
          Based in Tehran, Iran (UTC+3:30). For work enquiries, include the role, timeline, and a
          short description of the system — I reply by email.
        </p>
      </section>
    </div>
  )
}

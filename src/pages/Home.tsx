import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { usePageMeta } from '@/lib/usePageMeta'

const agentWork = [
  {
    title: 'Direct the agents',
    description:
      'Vibe coding with a plan: I turn intent into architecture, constraints, and acceptance checks, then let Cursor, Claude Code, and Codex compose the code. The final call — review, tests, ship — stays mine.',
  },
  {
    title: 'Build around the agents',
    description:
      'Not just using agents — building the tooling around them: MCP servers, automation hubs, and workflows that coordinate scripts, agents, and operational tooling.',
  },
  {
    title: 'Ship production underneath',
    description:
      'Agents write faster, not looser. The foundation is still .NET and C#, Vue, Go, PostgreSQL, and Docker — plus computer vision when the problem demands it — reviewed like any code that has to run.',
  },
]

export function Home() {
  usePageMeta({
    title: 'Building with AI Agents & Vibe Coding',
    description: profile.description,
  })

  return (
    <div className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="kicker">Software Engineer · AI Agents · Vibe Coding</p>
          <h1 id="hero-title" className="display hero__title">
            Armin Dashti
          </h1>
          <p className="hero__lede measure">
            I&apos;m Armin — a software engineer in Tehran who builds production software by
            directing AI coding agents. I set the intent and constraints, agents compose the
            implementation, and I review, test, and ship what stands up.
          </p>
          <div className="hero__actions">
            <Button asChild size="lg">
              <Link to="/projects">
                View work <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/who-am-i">About me</Link>
            </Button>
          </div>
        </div>

        <figure className="portrait">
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
        </figure>
      </section>

      <section className="section" aria-labelledby="agents-heading">
        <div className="section__head">
          <h2 id="agents-heading" className="section__title">
            Working with agents
          </h2>
          <span className="label">Agent-era work</span>
        </div>

        <ul className="card-grid">
          {agentWork.map((item) => (
            <li key={item.title}>
              <article className="card">
                <h3 className="card__title">{item.title}</h3>
                <p className="card__desc">{item.description}</p>
              </article>
            </li>
          ))}
        </ul>

        <p className="m-0">
          <Link to="/projects" className="link-arrow">
            See the agent-era work <ArrowRight aria-hidden="true" />
          </Link>
        </p>
      </section>
    </div>
  )
}

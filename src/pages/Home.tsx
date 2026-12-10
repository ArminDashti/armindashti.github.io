import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { usePageMeta } from '@/lib/usePageMeta'

const featuredNames = ['asip', 'netvan', 'lexmora']
const featured = featuredNames
  .map((name) => projects.find((project) => project.name === name))
  .filter((project): project is (typeof projects)[number] => Boolean(project))

export function Home() {
  usePageMeta({
    title: 'Software Engineer & AI Engineer',
    description: profile.description,
  })

  return (
    <div className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="kicker">Software Engineer · AI Engineer</p>
          <h1 id="hero-title" className="display hero__title">
            Armin Dashti
          </h1>
          <p className="hero__lede measure">
            I build production software with .NET and Vue, and ship AI systems — computer vision,
            data pipelines, and agentic tooling.
          </p>
          <p className="hero__meta-line">
            {profile.location} · Currently at Daroupakhsh Distribution
          </p>
          <div className="hero__actions">
            <Button asChild size="lg">
              <Link to="/projects">
                View work <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Get in touch</Link>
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
          <figcaption className="portrait__meta">
            <span>Portrait</span>
            <em>Tehran, IR</em>
          </figcaption>
        </figure>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="section__head">
          <h2 id="featured-heading" className="section__title">
            Selected work
          </h2>
          <Link to="/projects" className="link-arrow">
            All projects <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <ul className="work-list">
          {featured.map((project) => (
            <li key={project.name}>
              <a
                href={project.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="work-row"
              >
                <span className="work-row__top">
                  <h3 className="work-row__name">{project.name}</h3>
                  <ArrowUpRight aria-hidden="true" />
                </span>
                <p className="work-row__desc">{project.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="cta" aria-labelledby="cta-heading">
        <p className="kicker">Contact</p>
        <h2 id="cta-heading" className="display cta__title">
          Have something to build?
        </h2>
        <p className="measure mt-4 text-[var(--text-soft)]">
          For software and AI engineering work — full-time, contract, or an interesting side
          project — email is the fastest way to reach me.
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

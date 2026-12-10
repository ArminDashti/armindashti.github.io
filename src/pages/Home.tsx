import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { usePageMeta } from '@/lib/usePageMeta'

export function Home() {
  usePageMeta({
    title: 'Building with AI Agents & Vibe Coding',
    description: profile.description,
  })

  return (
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
  )
}

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { usePageMeta } from '@/lib/usePageMeta'

export function Home() {
  usePageMeta({
    title: 'Software Engineer & AI Engineer',
    description: profile.description,
  })

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <p className="kicker">Software Engineer · AI Engineer</p>
        <h1 id="hero-title" className="display hero__title">
          Armin Dashti
        </h1>
        <p className="hero__lede measure">
          I&apos;m Armin — a software engineer and AI engineer based in Tehran. I build production
          software with .NET and Vue, and AI systems for computer vision and data.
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

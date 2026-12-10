import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { usePageMeta } from '@/lib/usePageMeta'

export function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'This page does not exist on armindashti.github.io.',
  })

  return (
    <section className="flex min-h-[60vh] flex-col justify-center py-16">
      <p className="kicker">Error 404</p>
      <h1 className="display mt-4" style={{ fontSize: 'clamp(2.75rem, 8vw, 4.5rem)' }}>
        Page not found
      </h1>

      <p className="measure mt-6 text-lg text-[var(--text-soft)]">
        That page doesn&apos;t exist — the link may be old, or the file moved. The rest of the site
        is still here.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/">
            <ArrowLeft aria-hidden="true" /> Back home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/projects">
            <Compass aria-hidden="true" /> Browse projects
          </Link>
        </Button>
      </div>
    </section>
  )
}

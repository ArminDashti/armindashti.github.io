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
      <h1 className="display mt-4" style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}>
        Off the map<span className="accent-dot">.</span>
      </h1>

      <div className="terminal mt-8 w-full max-w-[560px]">
        <div className="terminal__bar">
          <span>bash</span>
          <span>exit 1</span>
        </div>
        <div className="terminal__body">
          <p className="terminal__line">
            <span className="prompt">$</span> cd /this-page
          </p>
          <p className="terminal__line terminal__dim">
            bash: cd: /this-page: No such file or directory
          </p>
          <p className="terminal__line">
            <span className="prompt">$</span> <span className="caret" aria-hidden="true" />
          </p>
        </div>
      </div>

      <p className="measure mt-6 text-lg text-[var(--text-soft)]">
        That page doesn&apos;t exist — the link may be old, or the file moved. The rest of the site is
        still here.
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

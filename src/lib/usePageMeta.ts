import { useEffect } from 'react'

type PageMeta = {
  title: string
  description?: string
}

const SITE = 'Armin Dashti'
const ORIGIN = 'https://armindashti.github.io'

function setMeta(selector: string, value: string, attribute = 'content') {
  const element = document.head.querySelector<HTMLElement>(selector)
  if (element) element.setAttribute(attribute, value)
}

export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    const fullTitle = `${title} — ${SITE}`
    const url = `${ORIGIN}${window.location.pathname}`

    document.title = fullTitle
    setMeta('link[rel="canonical"]', url, 'href')
    setMeta('meta[property="og:url"]', url)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[name="twitter:title"]', fullTitle)

    if (description) {
      setMeta('meta[name="description"]', description)
      setMeta('meta[property="og:description"]', description)
      setMeta('meta[name="twitter:description"]', description)
    }
  }, [title, description])
}

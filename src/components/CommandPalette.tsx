import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import {
  Briefcase,
  Copy,
  Github,
  Home as HomeIcon,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  Search,
  Sparkles,
  User,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { profile } from '@/content/profile'

type PaletteItem = {
  id: string
  group: 'Navigate' | 'Elsewhere' | 'Actions'
  label: string
  hint?: string
  icon: LucideIcon
  run: () => void
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return <PaletteDialog onClose={onClose} />
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const listId = useId()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const items = useMemo<PaletteItem[]>(() => {
    const go = (to: string) => () => {
      navigate(to)
      onClose()
    }

    const openExternal = (href: string) => () => {
      window.open(href, '_blank', 'noopener,noreferrer')
      onClose()
    }

    return [
      { id: 'home', group: 'Navigate', label: 'Home', hint: '/', icon: HomeIcon, run: go('/') },
      {
        id: 'work',
        group: 'Navigate',
        label: 'Work',
        hint: '/projects',
        icon: Briefcase,
        run: go('/projects'),
      },
      { id: 'cv', group: 'Navigate', label: 'CV', hint: '/cv', icon: User, run: go('/cv') },
      {
        id: 'about',
        group: 'Navigate',
        label: 'About',
        hint: '/who-am-i',
        icon: Sparkles,
        run: go('/who-am-i'),
      },
      {
        id: 'contact',
        group: 'Navigate',
        label: 'Contact',
        hint: '/contact',
        icon: MapPin,
        run: go('/contact'),
      },
      {
        id: 'github',
        group: 'Elsewhere',
        label: 'GitHub',
        hint: 'github.com/ArminDashti',
        icon: Github,
        run: openExternal(profile.links.github),
      },
      {
        id: 'linkedin',
        group: 'Elsewhere',
        label: 'LinkedIn',
        hint: 'in/armin-dashti',
        icon: Linkedin,
        run: openExternal(profile.links.linkedin),
      },
      {
        id: 'email',
        group: 'Actions',
        label: copied ? 'Email copied' : 'Copy email address',
        hint: profile.email,
        icon: Copy,
        run: () => {
          const write = navigator.clipboard?.writeText(profile.email)
          if (!write) {
            window.location.href = `mailto:${profile.email}`
            return
          }
          void write.then(() => setCopied(true)).catch(() => {
            window.location.href = `mailto:${profile.email}`
          })
        },
      },
      {
        id: 'mail',
        group: 'Actions',
        label: 'Send an email',
        hint: 'mailto',
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.email}`
          onClose()
        },
      },
      {
        id: 'print',
        group: 'Actions',
        label: 'Print / save CV as PDF',
        hint: 'opens /cv',
        icon: Printer,
        run: () => {
          navigate('/cv')
          onClose()
          window.setTimeout(() => window.print(), 350)
        },
      },
    ]
  }, [copied, navigate, onClose])

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return items
    return items.filter((item) =>
      `${item.label} ${item.hint ?? ''} ${item.group}`.toLowerCase().includes(normalized),
    )
  }, [items, query])

  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 0)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      restoreFocusRef.current?.focus?.()
    }
  }, [])

  function runItem(item: PaletteItem) {
    item.run()
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0))
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) =>
        filtered.length ? (index - 1 + filtered.length) % filtered.length : 0,
      )
      return
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      const item = filtered[activeIndex]
      if (item) runItem(item)
    }
  }

  const activeItem = filtered[activeIndex]

  return (
    <div className="palette" role="presentation" onKeyDown={handleKeyDown}>
      <div className="palette__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="palette__panel" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette__search">
          <Search aria-hidden="true" />
          <input
            ref={inputRef}
            className="palette__input"
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to a page, link, or action…"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={activeItem ? `palette-item-${activeItem.id}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="kbd">esc</kbd>
        </div>

        <ul className="palette__list" id={listId} role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li className="palette__empty">No match for “{query}”</li>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon
              const showGroup = index === 0 || filtered[index - 1].group !== item.group
              return (
                <li key={item.id} role="presentation">
                  {showGroup ? (
                    <div className="palette__group" aria-hidden="true">
                      {item.group}
                    </div>
                  ) : null}
                  <div
                    id={`palette-item-${item.id}`}
                    className="palette__item"
                    role="option"
                    aria-selected={index === activeIndex}
                    onClick={() => runItem(item)}
                    onMouseMove={() => setActiveIndex(index)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.hint ? <span className="palette__hint">{item.hint}</span> : null}
                  </div>
                </li>
              )
            })
          )}
        </ul>

        <div className="palette__foot">
          <span>
            <kbd className="kbd">↑</kbd>
            <kbd className="kbd">↓</kbd> navigate
          </span>
          <span>
            <kbd className="kbd">↵</kbd> select
          </span>
          <span>
            <kbd className="kbd">esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  )
}

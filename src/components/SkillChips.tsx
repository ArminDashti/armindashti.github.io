import {
  Atom,
  Boxes,
  Brain,
  Car,
  Code2,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  Plug,
  Smartphone,
  Workflow,
  Bot,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const glyphs: Record<string, LucideIcon> = {
  'Agentic AI': Bot,
  Android: Smartphone,
  'Clean Architecture': Layers,
  CQRS: GitBranch,
  'Computer Vision': Eye,
  'LLMs': Brain,
  'MCP': Plug,
  Microservices: Network,
  'NCNN / CV': Eye,
  PostgreSQL: Database,
  React: Atom,
  SOLID: Boxes,
  SQLite: Database,
  'Windows Forms': Code2,
  YOLO: Car,
  'Janus workflows': Workflow,
}

type SkillChipsProps = {
  skills: { label: string; icon?: string }[]
  label?: string
  className?: string
}

export function SkillChips({ skills, label, className }: SkillChipsProps) {
  return (
    <ul
      className={className ? `flex flex-wrap gap-2 ${className}` : 'flex flex-wrap gap-2'}
      aria-label={label}
    >
      {skills.map((skill) => {
        const Glyph = glyphs[skill.label]
        return (
          <li key={skill.label} className="chip">
            {skill.icon ? (
              <img
                src={skill.icon}
                alt=""
                className="chip__icon"
                width={13}
                height={13}
                loading="lazy"
              />
            ) : Glyph ? (
              <Glyph className="chip__glyph" aria-hidden="true" />
            ) : null}
            {skill.label}
          </li>
        )
      })}
    </ul>
  )
}

export function GlyphFor({ label }: { label: string }) {
  const Glyph = glyphs[label] ?? Code2
  return <Glyph className="chip__glyph" aria-hidden="true" />
}

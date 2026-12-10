# Design System Master: Armin Portfolio

> Dark minimal for armindashti.github.io.
> Tokens live in `src/index.css`; the standalone project pages mirror them in `public/style.css`.

## Style

- **Name:** Dark minimal
- **Mode:** Dark only
- **Keywords:** flat near-black background, off-white text, single near-white accent, IBM Plex Sans throughout, hairline borders, generous whitespace, pill buttons and chips
- **Avoid:** dotted/terminal grids, glows and gradients, blinking caret, numbered editor rows, mono display type, status-bar footer jokes, more than one accent, body copy below 12px

## Colors

| Role          | Value                    | CSS variable      |
| ------------- | ------------------------ | ----------------- |
| Background    | `#0f0f11`                | `--bg`            |
| Elevated      | `#17171a`                | `--bg-elevated`   |
| Hover         | `#1f1f23`                | `--bg-hover`      |
| Inset         | `#0a0a0c`                | `--bg-inset`      |
| Text          | `#f5f5f2`                | `--text`          |
| Text soft     | `#bcbbb2`                | `--text-soft`     |
| Text muted    | `#9d9d95`                | `--text-muted`    |
| Text faint    | `#8f8f88`                | `--text-faint`    |
| Accent        | `#f0f0ea`                | `--accent`        |
| Accent soft   | `#ffffff`                | `--accent-soft`   |
| Accent ink    | `#111113`                | `--accent-ink`    |
| Border        | `rgba(255,255,255,0.09)` | `--border`        |
| Border strong | `rgba(255,255,255,0.2)`  | `--border-strong` |
| OK            | `#4ade80`                | `--ok`            |

Primary buttons are `--accent` fill with `--accent-ink` text. Muted/faint text stays at
≥4.5:1 on `--bg` and `--bg-elevated`.

## Typography

- **Everything:** IBM Plex Sans (400–700), loaded in `index.html`; no other webfonts
- `.display` — page titles, `clamp(2.4rem–4.5rem)`, weight 650, slight negative tracking
- `.heading` / `.section__title` — section titles
- `.kicker` / `.label` — small uppercase muted eyebrows (no numbering)
- Body copy stays inside `.measure` (62ch), line-height 1.65

## Layout

- Max width `--page-max: 1080px`; page padding `clamp(1.25rem, 4vw, 2.5rem)`
- Radius: 16px cards/panels, 10px small controls, pill buttons/chips/nav active state
- Header: 64px sticky bar, plain name + text links, simple mobile dropdown (no command palette)
- Footer: one line — copyright + location, plus icon + Email/GitHub/LinkedIn/Cursor/X links
- Home is deliberately simple: a short personal introduction (name, two-sentence intro, portrait, two links) and nothing else; the full About page is `/who-am-i`
- Other pages keep their content/routes, restyled flat: project cards, CV timeline, fact list, contact rows

## Components

- `.card` — project card on `--bg-elevated` with hover lift
- `.timeline` — CV roles with date column and dash bullets
- `.chip` — pill skill tag with 13px logo or lucide glyph
- `.status` — small green-dot current-role line
- `.callout` / `.cta` — quiet elevated panels

## Motion

- Page enter: 320ms fade/rise; card hover: 160ms border/transform
- No blinking/pulsing decoration; respect `prefers-reduced-motion`

## Atmosphere

- Completely flat `--bg` field — no grid, glow, or gradient overlays
- Print styles hide header/footer for the CV

## Validation

- `npm run build` — typecheck + production bundle
- `npm run lint` — oxlint, zero warnings
- Browser check at desktop and mobile widths on every route

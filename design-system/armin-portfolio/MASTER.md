# Design System Master: Armin Portfolio

> Terminal-native editorial for armindashti.github.io.
> Tokens live in `src/index.css`; the standalone project pages mirror them in `public/style.css`.

## Style

- **Name:** Terminal editorial
- **Mode:** Dark only
- **Keywords:** near-black, dotted editor grid, warm paper-white text, single orange accent, mono display, hairline rules, status-bar footer, keyboard-first navigation
- **Avoid:** rounded dashboard cards, purple/blue AI gradients, emoji icons, large colored glow areas, more than one accent, body copy below 12px

## Colors

| Role          | Value                    | CSS variable    |
| ------------- | ------------------------ | --------------- |
| Background    | `#0a0a09`                | `--bg`          |
| Elevated      | `#101010`                | `--bg-elevated` |
| Hover         | `#161615`                | `--bg-hover`    |
| Inset         | `#060606`                | `--bg-inset`    |
| Text          | `#ecebe4`                | `--text`        |
| Text soft     | `#a3a29a`                | `--text-soft`   |
| Text muted    | `#8a8981`                | `--text-muted`  |
| Text faint    | `#85847c`                | `--text-faint`  |
| Accent        | `#f54e00`                | `--accent`      |
| Accent soft   | `#ff7a3d`                | `--accent-soft` |
| Accent ink    | `#160800`                | `--accent-ink`  |
| Border        | `rgba(255,255,255,0.08)` | `--border`      |
| Border strong | `rgba(255,255,255,0.16)` | `--border-strong` |
| OK            | `#3ddc84`                | `--ok`          |

Muted and faint tokens are contrast checked at ≥4.5:1 on both `--bg` and `--bg-elevated`.
Buttons use `--accent` fill with `--accent-ink` text (5.6:1). Keep accent to a few structural
marks: one kicker, the active nav underline, a caret, small counters.

## Typography

- **Display / labels / numerals:** JetBrains Mono (400–700)
- **Body:** IBM Plex Sans (400–600)
- Google Fonts loaded in `index.html`; no icon-font CDN (icons come from `lucide-react`)

| Class        | Use                                                       |
| ------------ | --------------------------------------------------------- |
| `.display`   | page titles, `clamp(2.6rem, 7vw, 5rem)`; hero `clamp(3.1rem, 9.2vw, 7rem)` |
| `.heading`   | section and card titles                                   |
| `.kicker`    | section eyebrow with a short accent rule                  |
| `.label`     | uppercase mono metadata, 0.75rem / 0.16em tracking        |
| `.index-num` | `/01`-style counters                                      |
| `.caret`     | blinking terminal block after the hero name               |

No text smaller than 12px; uppercase text keeps positive tracking, display text negative tracking.
Body copy stays inside `.measure` (62ch) and uses line-height 1.6.

## Layout

- Max width `--page-max: 1180px`; page padding `clamp(1.25rem, 4vw, 3rem)`
- Radius: `2px` everywhere — sharp corners, hairline borders, square grid cells
- Header: 60px sticky bar with numbered nav links and a `Ctrl/⌘ K` palette trigger
- Footer: editor-style status bar (`main · copyright · location · stack · UTF-8 · LF`)
- Page rhythm: 56–96px between sections; hairline dividers and numbered rows instead of card stacks
- Responsive: single column below 760px, animated mobile menu, no horizontal overflow

## Components

- `.page` / `.page-head` / `.section` — page rhythm and titled sections
- `.row-list` / `.row` — numbered editorial rows for focus areas
- `.card-grid` / `.card` — one-pixel-gutter grid for repositories
- `.terminal` — small terminal block used by the 404 page
- `.stat-grid` — four-up career metrics, two-up on mobile
- `.portrait__frame` — framed portrait with corner ticks
- `.chip` — mono skill tag with 13px logo or lucide glyph
- `.status` — pulsing dot pill for the current role
- `.callout` / `.cta` — quiet end-of-section actions
- `CommandPalette` — keyboard navigation, filtering, page jumps, links, copy email, print CV

## Motion

- Page enter: opacity + 10px rise, 450ms
- Command palette: 220ms fade/rise; mobile menu: 180ms slide/fade
- Nav underline: 220ms scaleX; caret blink with steps timing
- Hover: 140–220ms color/border/transform only
- Respect `prefers-reduced-motion`

## Atmosphere

- 26px dotted grid over `--bg`, subtle warm radial at the top-left
- Content sits on a single flat field; no decorative blobs, glows, or color washes
- Print styles flip to white paper and hide chrome for the CV

## Validation

- `npm run build` — typecheck + production bundle
- `npm run lint` — oxlint, zero warnings
- In-page audit at 1440 and 390 on every route: no must-fix issues apart from the project's own
  external font/analytics resources
- Real pointer checks: command palette open/select, mobile menu open/close

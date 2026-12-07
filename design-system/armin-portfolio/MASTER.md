# Design System Master: Armin Portfolio

> Dark, Cursor-inspired editor aesthetic for armindashti.github.io.
> Tokens are defined in `src/index.css`; this document describes how to use them.

## Style

- **Name:** Editor dark
- **Mode:** Dark only
- **Keywords:** near-black, warm paper-white text, orange accent, mono display, hairline rules, editorial grid
- **Avoid:** VS Code blue, purple/glow AI defaults, cream backgrounds, pill nav clusters, white logo
  plates on dark UI, fully-rounded cards, Font Awesome icon fonts

## Colors

| Role          | Value                    | CSS variable    |
| ------------- | ------------------------ | --------------- |
| Background    | `#080808`                | `--bg`          |
| Elevated      | `#101010`                | `--bg-elevated` |
| Hover         | `#171717`                | `--bg-hover`    |
| Text          | `#f2f1ec`                | `--text`        |
| Text soft     | `#a6a5a0`                | `--text-soft`   |
| Text muted    | `#6d6d68`                | `--text-muted`  |
| Accent        | `#f54e00`                | `--accent`      |
| Accent soft   | `#ff7a3d`                | `--accent-soft` |
| Accent ink    | `#100700`                | `--accent-ink`  |
| Accent muted  | `rgba(245,78,0,0.14)`    | `--accent-muted`|
| Border        | `rgba(255,255,255,0.09)` | `--border`      |
| Border strong | `rgba(255,255,255,0.18)` | `--border-strong`|

Buttons use orange fill with **accent ink** text, not white, for contrast.

## Typography

- **Display / labels / numerals:** JetBrains Mono (700/600)
- **Body:** IBM Plex Sans (400/500/600)
- Google Fonts loaded in `index.html`; no icon-font CDN (icons come from `lucide-react`)

| Class      | Use                                      |
| ---------- | ---------------------------------------- |
| `.display` | page titles, `clamp(2.75rem, 6.5vw, 5rem)` in practice |
| `.heading` | section and card titles                  |
| `.label`   | uppercase mono metadata, 0.68rem / 0.18em tracking |
| `.index-num` | `/01`-style counters                   |

## Layout

- Max width `--page-max: 1120px`; page padding `clamp(1.25rem, 4vw, 2.75rem)`
- Radius: `10px` (`--radius`), `6px` (`--radius-sm`)
- Header: 64px sticky bar, hairline border, blurred background
- Page rhythm: 80–112px between sections; hairline `rule-heading` dividers instead of card stacks
- Responsive: single column below 720px, mobile menu toggle, no horizontal overflow

## Components

- `.panel` — elevated surface with hairline border
- `.chip` — mono skill tag with 13px logo or lucide glyph
- `.status` — pulsing dot pill for the current role
- `.stat-grid` / `.stat` — 4-up career metrics, 2-up on mobile
- `.accent-dot` — orange terminal period on display headings

## Motion

- Page enter: opacity + 10px rise, 450ms
- Nav underline: 220ms scaleX
- Hover: 160–200ms color/border only
- Respect `prefers-reduced-motion`

## Atmosphere

- Soft orange radial at the top-left, faint 72px editor grid on `--bg`
- Logos sit on elevated dark plates via `ThemeLogo`
- Print styles flip to white paper and hide chrome for the CV

# armindashti.github.io

Personal site for **Armin Dashti** — Software Engineer & AI Engineer (Vibe coder), Tehran.

Built with React 19, Vite 6, Tailwind CSS 4, and React Router. Deployed to GitHub Pages by
GitHub Actions on every push to `main`.

Live: [armindashti.github.io](https://armindashti.github.io)

## Pages

| Route        | Page                                              |
| ------------ | ------------------------------------------------- |
| `/`          | Home — the About page: bio, facts, expertise       |
| `/who-am-i`  | Redirect to `/` (kept for old links)               |
| `/projects`  | Work — public repositories and side projects       |
| `/cv`        | CV — experience timeline, technologies, education  |
| `/contact`   | Contact — email, phone, social profiles            |
| `*`          | Styled 404                                         |

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Structure

```
src/
  components/layout/   SiteNav, SiteFooter, PageShell
  components/ui/       Button
  components/          SkillChips, ThemeLogo
  content/             profile, jobs, projects, tech data
  pages/               one component per route
  lib/                 cn() and usePageMeta()
  index.css            design tokens, shell, primitives, print styles
public/
  projects/<slug>/     standalone project placeholder pages
  style.css            shared styles for those pages
  images/, icons/      assets
design-system/armin-portfolio/MASTER.md
```

## Design

Dark minimal: flat near-black background, off-white text, one near-white accent, IBM Plex Sans
throughout, pill buttons/chips, and generous whitespace. Tokens live in `src/index.css`; the
system is documented in
[`design-system/armin-portfolio/MASTER.md`](design-system/armin-portfolio/MASTER.md).

## SEO and deploy

- Per-route `<title>` and meta description via `usePageMeta`
- Canonical URL, Open Graph, Twitter Card, JSON-LD (`Person`, `ProfilePage`, `WebSite`)
- `robots.txt`, `sitemap.xml`, and an SPA fallback in `404.html`
- `.github/workflows/deploy-pages.yml` builds and publishes `dist/` to GitHub Pages

## Navigation

- Simple primary nav (Home, Work, CV, Contact) with a pill active state; mobile dropdown menu
- Home (`/`) is the About page itself: three bio beats, facts, interests, obfuscated contact,
  and the two closing quotes. `/who-am-i` redirects to `/` for old links

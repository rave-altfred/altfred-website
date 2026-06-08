# Altfred Website

The corporate website for **Altfred** — a technology company focused on
building and operating digital businesses, software products, automation
systems, and AI-powered solutions.

It is intentionally informational and timeless: it presents who Altfred is,
what it does, and how it thinks, without tying the brand to specific products
or ventures that change over time.

## Tech stack

- **[Next.js 16](https://nextjs.org/)** (App Router, `output: "standalone"`)
- **React 19** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com/)** (CSS-first `@theme` configuration)
- **pnpm** package manager
- **Docker** multi-stage build → **DigitalOcean App Platform**

No database, authentication, or CMS — content lives in code and pages are
statically generated.

## Getting started

Requirements: **Node 22+** and **pnpm 10+** (`corepack enable` will provide it).

```bash
pnpm install
cp .env.example .env.local   # optional: set NEXT_PUBLIC_SITE_URL
pnpm dev                     # http://localhost:3000
```

### Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | Start the development server                 |
| `pnpm build`      | Production build (standalone output)         |
| `pnpm start`      | Run the production server (after `build`)    |
| `pnpm lint`       | Lint with ESLint (`eslint-config-next`)      |
| `pnpm typecheck`  | Type-check with `tsc --noEmit`               |

## Environment variables

| Variable               | Required | Description                                              |
| ---------------------- | -------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No       | Public origin (no trailing slash). Drives canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt`. Defaults to `https://altfred.com`. |

Because it is a `NEXT_PUBLIC_*` value, it is inlined at **build time** — set it
before building the Docker image (see deployment guide). A copy lives in
[`.env.example`](.env.example).

## Project structure

```
app/                     # App Router: pages, route handlers, SEO files
  layout.tsx             # Root layout (fonts, metadata, header/footer, JSON-LD)
  page.tsx               # Home
  about/ what-we-do/ contact/
  terms/ privacy/ cookies/
  api/health/route.ts    # Health check endpoint
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg
components/
  layout/  ui/  marketing/  legal/  seo/
lib/
  site.ts                # Single source of truth for content & navigation
  seo.ts                 # buildMetadata() helper
  cn.ts                  # className utility
public/                  # Logo + generated PWA icons
Dockerfile .dockerignore .do/app.yaml
docs/DEPLOYMENT.md
```

## Editing content

Most copy and structure live in [`lib/site.ts`](lib/site.ts) — navigation,
areas of focus, principles, capabilities, convictions, social links, and the
contact email. Update content there and the pages follow.

## Design system

Brand tokens are defined in [`app/globals.css`](app/globals.css) via Tailwind
v4's `@theme`:

- **Lime** `#AEE34E` — accent only (fills, glyphs); never text on light backgrounds.
- **Ink** `#37424C` — primary text and dark sections.
- Off-white surfaces, hairline borders, Geist Sans + Geist Mono typography.

## Accessibility & SEO

- Semantic landmarks, skip-to-content link, keyboard-accessible nav and mobile
  menu, visible focus rings, and `prefers-reduced-motion` support.
- Per-page metadata, canonical URLs, Open Graph / Twitter cards, generated
  `sitemap.xml`, `robots.txt`, web manifest, favicons, and Organization JSON-LD.

## Docker

```bash
# Build for the target platform (App Platform runs linux/amd64)
docker buildx build --platform linux/amd64 -t altfred-website .

# Run locally
docker run --rm -p 3000:3000 -e NEXT_PUBLIC_SITE_URL=http://localhost:3000 altfred-website

# Verify
curl -fsS http://localhost:3000/api/health
```

## Deployment

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for the full DigitalOcean
Container Registry + App Platform guide (registry creation, image push, app
creation, custom domain, and HTTPS).

## License

© Altfred. All rights reserved. The legal pages (Terms, Privacy, Cookies) are
templates and should be reviewed by qualified legal counsel before publication.

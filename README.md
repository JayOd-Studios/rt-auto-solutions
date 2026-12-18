# RT Auto Solutions

Multi-page website for RT Auto Solutions Inc., an auto repair shop at 61 Baird Place, St. John's, NL A1B 2A7.

Built with Next.js (App Router, static export) and deployed to GitHub Pages at
`https://jayod-studios.github.io/rt-auto-solutions/`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, services, why RT, process, call to action |
| `/about` | About the shop, at-a-glance facts, promises |
| `/services` | All seven services in an accordion, each linking to a preselected quote |
| `/service-details` | One linkable section per service (`#diagnostics`, `#auto-repair`, `#maintenance`, `#brakes`, `#tires`, `#inspections`, `#air-conditioning`) |
| `/project-details` | Recent work page built around services and the four-step process (real job photos to be added) |
| `/quote` | Validated quote form that opens a mailto draft to inquiry@rt-autosolutions.ca; `?service=` preselects a service |
| `/contact` | Address, phone, email, hours with today highlighted, map link, LocalBusiness JSON-LD |
| `/terms` | Plain terms for quotes and repairs |
| `/privacy` | Plain privacy page for the quote form and contact details |
| `/404` | Branded 404 page (also used by `app/not-found.tsx` and `out/404.html`) |

## Colour scheme and type

Matches the real logo: black, silver and white only. No blue, orange or yellow.

- Black `#000000` for the header and footer, `#060606` for dark sections
- Silver `#c3bcbb` primary metallic, light silver `#e8e8e8`, mid grey `#6b6b6b` for secondary text and borders
- White `#ffffff` light sections with near-black text `#1a1a1a`
- Buttons are black with silver or white text and turn silver on hover
- Headings use Barlow bold in sentence case; small labels use IBM Plex Mono

## Assets

- `public/assets/rt-auto-logo-on-black.png` — real logo, used in the header and footer on pure black
- `public/assets/rt-auto-logo-transparent.png` — transparent logo, dark surfaces only (never on white)
- `public/assets/hero-engine.jpg` — the owner's own photo, used as the home hero
- `public/assets/og-image.jpg` — 1200×630 social image made from the hero photo
- `public/favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png` — generated from the logo mark

## Development

```bash
npm install
npm run dev      # local dev server (no basePath)
npm run build    # static export to out/ with basePath /rt-auto-solutions
npm run lint
```

`next.config.ts` sets `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`
and `basePath: "/rt-auto-solutions"` in production. `src/lib/asset.ts` adds the basePath to
image sources and metadata icons. Pushing to `main` runs `.github/workflows/deploy.yml`,
which builds and publishes `out/` to GitHub Pages.

## Content notes

Only confirmed facts are used: address, phone, email, hours (Mon–Fri 9 AM–6 PM), the seven
services, and that electrical work is limited to basic electrical diagnostics. No ratings,
prices, certifications or invented projects are shown. Items that still need owner
confirmation (real job photos, payment and warranty terms, privacy retention details) are
listed in the handover notes.

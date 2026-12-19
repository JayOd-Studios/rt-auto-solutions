# RT Auto Solutions

Multi-page website for RT Auto Solutions Inc., an auto repair shop at 61 Baird Place, St. John's, NL A1B 2A7.

Built with Next.js (App Router, static export) and deployed to GitHub Pages at
`https://jayod-studios.github.io/rt-auto-solutions/`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: utility strip (address, hours, phone), hero with owner photo and solid info panel, services ledger, how a job goes, FAQ, closing call band |
| `/about` | How we work, shop facts, what we promise, contact and hours |
| `/services` | Services ledger grouped by need: what is included, price logic, time logic, links |
| `/service-details` | One section per service (`#diagnostics`, `#auto-repair`, `#maintenance`, `#brakes`, `#tires`, `#inspections`, `#air-conditioning`, `#electrical`): symptoms, what we check, the fix, price, time, FAQ, photo and a preselected quote link |
| `/project-details` | Recent work: honest empty state (no job write-ups published yet), the work we take on, and how a job moves through the shop |
| `/quote` | Three-step quote form (service and timing, vehicle, contact), validated step by step, opens a mailto draft to inquiry@rt-autosolutions.ca; `?service=` preselects any of the eight services |
| `/contact` | Address, phone, email, hours table with today marked, Google Maps embed, LocalBusiness JSON-LD |
| `/terms` | Plain terms for quotes and repairs, dated, 65ch column |
| `/privacy` | Plain privacy page for the quote form and contact details, dated, 65ch column |
| `/404` | Plain 404 with services, hours, call and home links (also used by `app/not-found.tsx` and `out/404.html`); not linked in the nav or footer |

## Design system

- Colours: paper `#F7F7F5`, ink `#141414`, graphite `#1B1D1F` (header, footer, dark bands), silver hairline `#C9CDD2`, safety orange `#E85D04`
- Orange is a flat accent for Call, Quote and active states only. No orange text on paper, no orange washes, no orange gradients
- Type: one family, Archivo. Display uses the width axis (`font-stretch: 125%`, weights 700–800), text uses 400–500. Tabular numbers. Fluid `clamp()` scale, left aligned
- Radius: buttons and inputs 6px, cards and panels 10px maximum, photos square. No pill shapes; only the mobile filter-free radio options use 6px boxes and the status dot is a 10px dot
- Border or shadow, never both. Cards use a hairline border; nothing has a shadow
- No gradients anywhere: no gradient text, buttons, banners, section washes or glows. No glass cards, no marquee, no section-number eyebrows, no hover lift
- Motion: Lenis smooth scroll on desktop only (1024px+, off with reduced motion); Motion `LazyMotion` (`m` only) for the More info dropdown, mobile menu, quote step transitions and radios. `MotionConfig reducedMotion="user"` and a global reduced-motion rule turn all motion off. No GSAP
- Photos: the owner's engine photo is the home hero. Stock photos from Pexels are secondary texture only, with subject-only captions, and are never captioned as the shop, team or customer work
- Tokens and component classes live in `src/app/globals.css` (`.display`, `.display-mid`, `.btn`, `.btn-orange`, `.btn-ink`, `.btn-line`, `.btn-line-light`, `.link-ink`, `.link-inline`, `.card`, `.panel-dark`, `.photo`, `.faq`)

## Photo shoot list (real photos still needed)

These are the photos that should replace the stock texture once the owner can supply them:

1. Shop exterior with signage and the 61 Baird Place frontage (day, overcast is fine)
2. Service bays, wide and medium shots, clean and working
3. Technicians working, with written consent (no faces looking at the camera)
4. Diagnostics in use: scan tool, testing, a screen with no readable plate or customer data
5. Old vs new parts, side by side on the bench (pads, rotors, filters, battery)
6. Signage and entrance details (hours sign, door, logo)
7. Owner or technician portrait, optional, with consent
8. Real job photos for Project Details: vehicle (plate covered), problem, found, fixed, after

Photos must not show readable plates, customer names or third-party logos. No smiling-at-camera stock poses.

## Assets

- `public/assets/rt-auto-logo-on-black.png` — enhanced logo (the only raster logo used in the header, footer and structured data); sits in the graphite header and footer with `mix-blend-screen` so no black box shows
- `public/assets/rt-auto-logo-transparent.png` — enhanced transparent logo (kept in the repo for dark surfaces; not currently placed on a page)
- `public/assets/hero-engine.jpg` — the owner's own photo, home hero
- `public/assets/og-image.jpg` — 1200×630 social image made from the hero photo
- `public/favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png` — generated from the enhanced logo `public/assets/rt-auto-logo-on-black.png` (car and wrench mark on black). The original WhatsApp JPEG is not used anywhere in the repo
- `public/photos/*.jpg` — stock photos from Pexels. Only the eight files in `src/lib/photos.ts` are used by the site

## Photo credits

Stock photos are from [Pexels](https://www.pexels.com) under the Pexels License (free to use, no attribution required). Registry: `src/lib/photos.ts`.

| File | Photographer | Pexels photo |
| --- | --- | --- |
| `engine-bay.jpg` | Sergey Meshkov | https://www.pexels.com/photo/open-hood-of-a-car-8478228/ |
| `hands-engine.jpg` | Anna Shvets | https://www.pexels.com/photo/an-auto-mechanic-repairing-the-car-engine-4315571/ |
| `service-maintenance.jpg` | Artem Podrez | https://www.pexels.com/photo/a-mechanic-fixing-a-car-8985707/ |
| `brake-disc.jpg` | agustin olmedo | https://www.pexels.com/photo/automotive-brake-maintenance-in-workshop-30470930/ |
| `brake-caliper.jpg` | Erik Mclean | https://www.pexels.com/photo/close-up-of-car-brake-caliper-and-disc-34277926/ |
| `tire-change.jpg` | Erik Mclean | https://www.pexels.com/photo/winter-tire-maintenance-with-socket-wrench-41253545/ |
| `service-brakes.jpg` | Gustavo Fring | https://www.pexels.com/photo/a-person-fixing-a-car-6870300/ |
| `service-air-conditioning.jpg` | Asm Arif | https://www.pexels.com/photo/close-up-of-air-conditioning-in-car-7540410/ |

Unused stock files in `public/photos/` (for example `service-inspections.jpg`, `service-diagnostics.jpg`, `service-tires.jpg`, `shop-*.jpg`, `battery.jpg`) are kept in the repo but not referenced.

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
prices, certifications, years in business, team sizes or invented projects are shown. Every
service price reads "Quoted after inspection" and every time reads "Confirmed when you book".

Still needs owner confirmation: Terms and Privacy wording (both dated December 19, 2026),
real job write-ups for Project Details, and the photo shoot list above.

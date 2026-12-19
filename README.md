# RT Auto Solutions

Multi-page website for RT Auto Solutions Inc., an auto repair shop at 61 Baird Place, St. John's, NL A1B 2A7.

Built with Next.js (App Router, static export) and deployed to GitHub Pages at
`https://jayod-studios.github.io/rt-auto-solutions/`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, services, why RT, process, call to action |
| `/about` | About the shop, at-a-glance facts, photo band, promises, process, hours and contact |
| `/services` | All seven services in an accordion with photos, each linking to a preselected quote, plus the basic electrical diagnostics note |
| `/service-details` | One linkable section per service (`#vehicle-diagnostics`, `#auto-repair`, `#preventative-maintenance`, `#brakes`, `#tires`, `#inspections`, `#air-conditioning`, `#electrical`) with a photo header, what it covers, signs you need it and a preselected quote link |
| `/project-details` | Gallery of the kinds of work we do, the eight services we take on (including Basic Electrical Diagnostics), and the four-step process |
| `/quote` | Validated quote form that opens a mailto draft to inquiry@rt-autosolutions.ca; `?service=` preselects a service (all eight options) |
| `/contact` | Address, shop photo, phone, email, hours with today highlighted, map link, LocalBusiness JSON-LD |
| `/terms` | Plain terms for quotes and repairs |
| `/privacy` | Plain privacy page for the quote form and contact details |
| `/404` | Branded 404 page (also used by `app/not-found.tsx` and `out/404.html`); not linked in the nav or footer |

## Design

Black, silver and white only, matching the logo. No blue, orange, yellow, purple or rainbow.

- Silver metal gradient for headline accents and pills: `#f2f2f2` → `#c3bcbb` → `#8a8a8a`
- Dark sections: black to charcoal gradient with a soft radial silver glow, set in panels with 8px corners
- Light sections: white to `#f0efee`
- Buttons: black-charcoal gradient with a silver border, 6px corners; hover turns silver gradient with black text
- Cards and panels: gradient surface with a 1px silver gradient border, 8px corners maximum and soft shadows
- Small corners only: buttons and inputs 6px, cards and photo frames 8px, badges and service labels 4px. No pill shapes. Hero, page headers and footer have straight edges
- Photo frames with gentle hover zoom
- Hero: owner photo with a black gradient overlay that fades into the next section, slow Ken Burns zoom and gentle parallax, silver gradient headline word by word, logo glow, floating glass cards (open/closed, hours, tap to call), scroll cue and service pills that animate in
- Calm motion only: silver scroll progress bar, a slow service marquee of gradient badges, an animated beam on the process steps. All motion turns off with `prefers-reduced-motion`
- Design tokens and component classes live in `src/app/globals.css` (`@layer components`): `.text-metal`, `.btn-metal`, `.btn-metal-ghost`, `.btn-metal-active`, `.card-metal`, `.card-dark`, `.glass-card`, `.pill-metal`, `.pill-outline`, `.section-dark`, `.section-light`, `.photo-frame`, `.logo-glow`, `.kenburns`

## Assets

- `public/assets/rt-auto-logo-on-black.png` — real logo, used in the header and footer on pure black
- `public/assets/rt-auto-logo-transparent.png` — transparent logo, dark surfaces only (never on white)
- `public/assets/hero-engine.jpg` — the owner's own photo, used as the home hero
- `public/assets/og-image.jpg` — 1200×630 social image made from the hero photo
- `public/favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png` — generated from the logo mark
- `public/photos/*.jpg` — stock photos from Pexels (see credits below)

## Photo credits

All stock photos are from [Pexels](https://www.pexels.com) under the Pexels License (free to use, no attribution required). They were downloaded at 1200px wide and resized to a maximum of 1400px. The registry is in `src/lib/photos.ts`.

| File | Photographer | Pexels photo |
| --- | --- | --- |
| `service-diagnostics.jpg` | Daniel Andraski | https://www.pexels.com/photo/mechanic-working-with-car-engine-13065692/ |
| `service-auto-repair.jpg` | Anna Shvets | https://www.pexels.com/photo/an-auto-mechanic-repairing-the-car-engine-4315572/ |
| `service-maintenance.jpg` | Artem Podrez | https://www.pexels.com/photo/8985707/ |
| `service-brakes.jpg` | Gustavo Fring | https://www.pexels.com/photo/6870300/ |
| `service-tires.jpg` | Erik Mclean | https://www.pexels.com/photo/41253544/ |
| `service-inspections.jpg` | Artem Podrez | https://www.pexels.com/photo/8986138/ |
| `service-air-conditioning.jpg` | Asm Arif | https://www.pexels.com/photo/7540410/ |
| `service-electrical.jpg` | Julia Avamotive | https://www.pexels.com/photo/6473244/ |
| `shop-interior.jpg` | Renee Razumov | https://www.pexels.com/photo/33814732/ |
| `shop-lift.jpg` | Renee Razumov | https://www.pexels.com/photo/33814736/ |
| `hands-engine.jpg` | Anna Shvets | https://www.pexels.com/photo/4315571/ |
| `engine-hands-close.jpg` | Anna Shvets | https://www.pexels.com/photo/4315573/ |
| `brake-disc.jpg` | agustin olmedo | https://www.pexels.com/photo/30470930/ |
| `brake-caliper.jpg` | Erik Mclean | https://www.pexels.com/photo/34277926/ |
| `tire-change.jpg` | Erik Mclean | https://www.pexels.com/photo/41253545/ |
| `wheel-close.jpg` | Artem Podrez | https://www.pexels.com/photo/8986147/ |
| `engine-bay.jpg` | Sergey Meshkov | https://www.pexels.com/photo/8478228/ |
| `diagnostic-tool.jpg` | Daniel Andraski | https://www.pexels.com/photo/13065692/ |
| `car-lift.jpg` | Artem Podrez | https://www.pexels.com/photo/8985514/ |
| `battery.jpg` | JS Leng | https://www.pexels.com/photo/4374843/ |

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
prices, certifications or invented projects are shown. The Project Details gallery shows
the kinds of work we do, not claimed jobs, customers or results. Items that still need owner
confirmation (real job photos, payment and warranty terms, privacy retention details) are
listed in the handover notes.

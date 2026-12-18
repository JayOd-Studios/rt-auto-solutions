# RT Auto Solutions — Website

Website for RT Auto Solutions, an auto repair shop at 61 Baird Place, St. John's, NL.
Built by JayOd Studios.

**Live site:** https://jayod-studios.github.io/rt-auto-solutions/

## Stack

- Next.js 16 (App Router, static export) and React 19
- Tailwind CSS v4 and shadcn/ui (Base UI primitives)
- Motion (Framer Motion) and GSAP ScrollTrigger
- React Bits components: SplitText, ScrollVelocity, SpotlightCard, Stepper (process on mobile)
- Magic UI components: BlurFade, BorderBeam, AnimatedBeam, TextReveal, DotPattern
- Animate UI component: Accordion (Radix + Motion, services section)

## Colour scheme

Exact tokens in `src/app/globals.css`:

- Background and surface: `#ffffff`
- Default text: `#342c26`
- Headings (light sections): `#1e88e5`
- Accent: `#1565c0` (hover `#0d47a1`; on dark surfaces `#64b5f6` for small text)
- Light section background: `#f9f7f6`
- Dark sections: background `#060606`, text and headings `#ffffff`, surface `#252525`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. The `/rt-auto-solutions` base path is applied only in production builds.

```bash
npm run build   # static export to out/
npm run lint
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static export and
publishes `out/` to GitHub Pages. The site is served from the `/rt-auto-solutions` sub-path.

**One-time prerequisite:** GitHub Pages must be enabled for the repository with GitHub Actions
as the source. Go to **Settings → Pages → Build and deployment → Source** and choose
**GitHub Actions**. The workflow's built-in token can deploy to an existing Pages site but
cannot create one. After Pages is enabled, re-run the workflow (or push to `main`).

## Quote form

The quote form has no backend. It validates the fields in the browser and opens the visitor's
email app with a pre-filled message to inquiry@rt-autosolutions.ca.

## Content rules

Only confirmed business facts are used: name, address, email, phone, hours (Monday to Friday,
9 AM to 6 PM, America/St_Johns) and the seven core services. No prices, statistics, reviews,
ratings, certifications or awards are shown. Electrical work is listed as basic diagnostics only.

## Photography

Photos are from Pexels (free Pexels license), cropped, colour-graded and converted to WebP:

- Hero / Open Graph: https://www.pexels.com/photo/7564863/
- Engine bay: https://www.pexels.com/photo/4116224/
- Hands on engine: https://www.pexels.com/photo/4315572/

Swap these for photos of the real shop and team when they are available.

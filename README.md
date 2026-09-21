# Aditya Katap — engineering portfolio

A static Next.js portfolio with case studies for Anuvu and MediaShippers, technical diagrams, and an explicitly experimental Mingloo section.

## Local development

Use Node.js 22.13 or newer (or a supported newer LTS release).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173/portfolio/. The development server reloads after edits.

```sh
npm run lint
npm run typecheck
npm run build
npm run check:export
```

`npm run build` exports the website into `out/`. It needs no application backend. Serve that directory with any static host. `next start` is not used for static exports.

## Personal links and resume

Edit `src/content/profile.ts`, specifically `siteConfig.links`:

- `github`: your actual HTTPS GitHub profile URL.
- `linkedin`: your actual HTTPS LinkedIn profile URL.
- `email`: your email address, without `mailto:`.
- `phone`: your international phone number, used for a clickable `tel:` link.
- `resume`: place your PDF at `public/resume.pdf`, then set this to `/portfolio/resume.pdf`.

Empty values are deliberately omitted from navigation and contact actions. The site does not contain invented profiles, a nonfunctional contact form, or an empty downloadable resume. Update `siteConfig.url` if moving to another domain; it controls canonicals, sitemap entries, Open Graph URLs, and structured data.

## Content and components

- `src/content/profile.ts`: profile, stack, links, learning.
- `src/content/projects.ts`: typed case-study content and project facts.
- `src/components/home-sections.tsx`: the home page's editorial sections.
- `src/components/case-study.tsx`: reusable detailed project page.
- `src/components/architecture.tsx`: accessible HTML/CSS architecture flows; no external images.
- `src/components/header.tsx`: the original responsive navigation, rendered without client-side state.
- `src/components/ui.tsx`: shared headings, tags, disclosure and arrow primitives.
- `src/app/globals.css`: visual tokens, responsive layout, reduced-motion styles.

The project keeps most UI as server components and uses native disclosure elements. There is no component-library dependency because the required controls are adequately covered by semantic HTML.

## Content boundaries

Only supplied scale figures are used: 6+ overall IT years, approximately 4+ full-stack years, 900,000+ S3 objects, approximately 18,000 historical titles, 4,000+ MediaShippers titles, and an approximate PostgreSQL pool change from 10 to 20 connections. No benchmark gains, SLAs, compliance claims, or production AI features are implied.

Architecture drawings describe logical responsibilities, not an exact deployed network topology. Engineering takeaways are derived from the documented trade-offs. The Insurance Transaction CMS and Pharmacy CRM are named without invented business functionality. Java/Spring and AI learning are separate from production expertise. Mingloo's AI provider remains planned / under exploration.

No portrait or project screenshots were supplied. The design uses actual technical diagrams instead of fake screenshots; optional future assets can go in `public/`. No social-preview image is generated; Open Graph and Twitter text metadata are included.

## Hosting

The existing Sites project identity is preserved in `.openai/hosting.json`; its static output directory is `out`. The Site remains private until its audience is intentionally changed. Search metadata becomes externally useful when the site is made public. Do not commit generated `out/`, temporary archives, secrets, or local QA screenshots.

## GitHub Pages
The deployment target is https://adityakatap8.github.io/portfolio/. The Next.js basePath is /portfolio. Enable Settings > Pages > GitHub Actions in the adityakatap8/portfolio repository. The workflow in .github/workflows/deploy.yml builds and publishes out/ on pushes to main. Public assets such as a future resume must include /portfolio in their URLs. The original Sites configuration is retained as historical configuration; GitHub Actions does not use it.

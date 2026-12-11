# Brightway Holdings website

Static website for Brightway Holdings, built with [Astro](https://astro.build) from the
"Brightway Website Rework" design and the "Brightway" design system.

## Run locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

The site is served at http://localhost:4321/brightway/ (the `/brightway` base path matches GitHub Pages).

```bash
npm run build     # outputs the static site to dist/
npm run preview   # serves dist/ locally
```

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.
In the repository settings, open **Pages** and set **Build and deployment > Source** to **GitHub Actions**.
The site is published at https://adhis-hertanto.github.io/brightway/.

If the site moves to a custom domain, change `site` and remove `base` in `astro.config.mjs`.

## Structure

| Path | Purpose |
|---|---|
| `src/pages/` | One page per desktop and mobile artboard pair |
| `src/layouts/BaseLayout.astro` | Alert bar, header, footer and page shell |
| `src/components/` | Header (Products dropdown, mobile menu), footer, alert bar, images, icons, page components |
| `src/styles/global.css` | Design tokens as CSS variables, fonts and base styles |
| `src/scripts/disclosure.ts` | Accordion behaviour |
| `src/assets/` | Images, logos and fonts from the design files (optimised to WebP at build time) |
| `src/lib/site.ts` | Routes, base path helper and the brochure path |
| `public/` | Files copied as they are (favicon, brochure) |

Breakpoints: the header switches to the mobile menu at 900px and below. Page content switches to the
mobile artboard layout at 640px and below.

## Still to decide

- **Contact form:** where submissions go, the success and error messages, and the error state design.
  The form currently validates required fields in the browser and does not send anything
  (`src/pages/contact.astro`).
- **Brochure:** add the PDF at `public/files/brightway-brochure.pdf`. "Download Brochure" opens it in a new tab.
  To use another file name, change `brochurePath` in `src/lib/site.ts`.

## Fonts

Geist and Geist Mono, from the design system, under the SIL Open Font License (`src/assets/fonts/OFL.txt`).

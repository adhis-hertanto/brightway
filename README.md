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

## Fluid sizing

Sizes are written in artboard pixels times a fluid unit, `calc(N * var(--u))`, defined in
`src/styles/global.css`. Type, spacing, images and icons scale with the viewport, so the page keeps the
same proportions on a laptop and a large monitor.

| Viewport | Design used | 1 unit | Range |
|---|---|---|---|
| 641px and wider | 1440 desktop artboard | 100vw / 1440 | 0.85px (1224px wide) to 1.5px (2160px wide) |
| 640px and narrower | 390 mobile artboard | 100vw / 390 | 0.82px (320px wide) to 1.2px (468px wide) |

At 1440px and 390px the unit is exactly 1px, so the pages match the artboards. Outside the ranges the
unit stops changing and the layout reflows instead. Borders and focus outlines stay at 1px and 2px.
When adding styles, write `calc(24 * var(--u))` instead of `24px`.

Layout breakpoints: the header switches to the mobile menu at 900px and below, and page content switches to
the mobile artboard layout at 640px and below.

## Motion

All motion lives in `src/scripts/motion.ts`, `src/scripts/disclosure.ts` and the Motion block at the end of `src/styles/global.css`. It is switched off entirely when the visitor's system asks for reduced motion.

| Effect | Where | How |
| --- | --- | --- |
| Appear on scroll | Text, buttons and images in the page content | Tagged automatically with `data-reveal`. Add `data-no-reveal` to an element to leave it and its children out. |
| Hero parallax | Home, About and Certifications heroes | `data-parallax` on the section, with `data-parallax-media`, `data-parallax-content` and `data-parallax-dim` inside it. |
| Accordions | Every `button[data-disclosure]` | The panel height animates open and closed. |
| Mask slide | Product gallery thumbnails, Map / Photo switch | `maskIn()` from `motion.ts`: the new view is revealed from the bottom up. |
| Page transitions | Every link between pages | Pure CSS cross-document View Transitions in `global.css`: the new page wipes up from the bottom. Browsers without support (currently Firefox) navigate as normal. |
| Footer curtain | Every page | The page content (`.page`) scrolls up off the footer, which waits behind it. Only used when the footer fits in the viewport, so not on phones. |
| Header | Every page | Hides on scroll down, returns on scroll up. No background on desktop: the logo turns white or dark to match what is behind it. |
| Scam alert bar | Top of the header | Rotates the three alerts every 6 seconds (paused on hover or focus). Read more, and the whole bar, lead to the alert on show. Copy for alerts 2 and 3 is in `src/components/AlertBar.astro`. |
| Products dropdown and mobile menu | Header | The dropdown drops and fades in. The mobile menu panel slides down and its links follow one after another. |
| Button hover | Filled buttons with the `fx-fill` class | A darker fill slides up from the bottom. Set `--fill-hover` to change its colour. |

Heroes are the full height of the viewport (`100svh`), with a minimum height so the content always fits.

## Still to decide

- **Contact form:** where submissions go, the success and error messages, and the error state design.
  The form currently validates required fields in the browser and does not send anything
  (`src/pages/contact.astro`).
- **Brochure:** add the PDF at `public/files/brightway-brochure.pdf`. "Download Brochure" opens it in a new tab.
  To use another file name, change `brochurePath` in `src/lib/site.ts`.

## Fonts

Geist and Geist Mono, from the design system, under the SIL Open Font License (`src/assets/fonts/OFL.txt`).

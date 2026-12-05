# Iybrid website

Marketing website for Iybrid, a Canberra-based ICT recruitment and labour hire business. Live at [iybrid.com.au](https://iybrid.com.au).

Built with [Astro](https://astro.build) as a static site with plain CSS. See `CLAUDE.md` for brand, editorial and workflow rules, and `TASKS.md` for the roadmap.

## Requirements

- Node.js 22.23.4 or later (see `.nvmrc`)

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at http://localhost:4321 |
| `npm run build` | Type-check (`astro check`) and build the static site to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |

## Structure

| Path | What it is |
|---|---|
| `src/styles/tokens.css` | Design tokens: colours, type scale, spacing, radii, glass effect, motion |
| `src/styles/global.css` | Base styles and shared primitives (buttons, eyebrow labels, glass card, reveal) |
| `src/layouts/BaseLayout.astro` | Page shell: head, fonts, skip link, nav, CTA band, footer, reveal script |
| `src/components/` | `Nav`, `Footer`, `CtaBand`, `Icon` |
| `src/data/site.ts` | Navigation links and published contact details |
| `src/pages/` | One file per page |
| `public/brand/` | Logo PNGs (never redraw or recolour). `iybrid-logo.png` and `iybrid-mark.png` are from Luke's source files; `iybrid-logo-white.png` is the white logo from v3, used on dark backgrounds until an official white version exists |
| `public/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` | Made from `iybrid-mark.png`, padded to a square without stretching |
| `Iybrid logo (Source files)/` | Luke's original logo source files |
| `legacy/` | The original v3 site, reference only |

Pages build to flat files (`about.html`, not `about/index.html`) so the v3 URLs keep working on the cPanel host.

Fonts (Inter, Instrument Serif, JetBrains Mono) are self-hosted through Fontsource packages, so no requests go to Google Fonts.

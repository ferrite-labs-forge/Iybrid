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
| `npm run check:links` | Check every internal link, image, font and `#anchor` in the built `dist/` (run `npm run build` first) |
| `npm run check:lighthouse` | Run Lighthouse three times on every built page and fail if Performance < 90, Accessibility < 95 or SEO < 95 (run `npm run build` first; needs Chrome, or set `CHROME_PATH`) |

## Checks on pull requests

`.github/workflows/ci.yml` runs on every pull request (and can be started by hand from the Actions tab). It has three checks, which show up at the bottom of the PR:

| Check | Fails when |
|---|---|
| Build (no warnings) | `npm run build` fails, or the type-check or build prints any warning |
| Link check | Any internal link, image, font or `#anchor` is broken (`linkinator.config.json`). Links to other websites are not checked |
| Lighthouse | Any page scores below the thresholds in `lighthouserc.json` (median of three runs). Full reports are attached to the run as `lighthouse-reports` |

The workflow only reads the repository: it uses no secrets and deploys nothing. Third-party actions are pinned to a full commit SHA.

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

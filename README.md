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

The CI workflow only reads the repository: it uses no secrets and deploys nothing. Third-party actions are pinned to a full commit SHA.

## Publishing the site

`.github/workflows/deploy.yml` builds the site and uploads `dist/` to the VentraIP host (`public_html`) over FTPS, using [SamKirkland/FTP-Deploy-Action](https://github.com/SamKirkland/FTP-Deploy-Action).

### When it runs

| Trigger | What happens |
|---|---|
| A pull request is merged into `main` | Build, wait for approval, then upload for real |
| Actions tab → **Deploy** → **Run workflow** | Build, wait for approval, then a **dry run** by default: it connects and lists what it would upload, but changes nothing. Untick "Dry run" to upload for real |

The upload job only runs for `main`, uses the GitHub Environment `production`, and waits for a required reviewer to approve it. Two deploys never run at the same time.

### What it will and won't touch

- It uploads new and changed files only. After each upload it saves a list of what it uploaded in `public_html/.ftp-deploy-sync-state.json`, and the next run compares against that list.
- It never empties `public_html` (`dangerous-clean-slate` is off), so cPanel files, email settings, `.htaccess` and anything else already there are left alone.
- The only files it ever removes are ones it uploaded on an earlier run that are no longer part of the site (for example a page that was deleted, or an old `_astro/` file with a changed name). If a whole folder it created drops out of the site, it removes that folder and everything in it, so don't put files by hand inside folders the site owns (`_astro/`, `brand/`).
- If `.ftp-deploy-sync-state.json` is deleted, the next run uploads everything again (slower, but safe).
- The site has no `.htaccess` of its own, so the host's one is never replaced.

### One-off setup (repo owner)

1. **Find the FTP details.** Log in to VIPcontrol → My Services → Websites & Hosting → Web Hosting → **Manage** → "cPanel and FTP Details". You need the FTP hostname, username and password (click the eye icon; "Reset Password" if it doesn't work). Prefer the **FTP Hostname** (the server's own name) over `ftp.iybrid.com.au`, because the secure connection checks that the server's certificate matches the name used.
   - Better: in cPanel → **FTP Accounts**, create an account just for deploys with its directory set to `public_html`. Then a leaked password can only reach the website folder. If you do this, also set the variable in step 3.
2. **Create the environment.** GitHub repo → Settings → Environments → **New environment** → name it `production`. Then:
   - Tick **Required reviewers** and add yourself.
   - Under **Deployment branches and tags**, choose **Selected branches and tags** and add `main`.
   - Under **Environment secrets**, add `FTP_SERVER` (hostname only, no `ftp://`), `FTP_USERNAME` and `FTP_PASSWORD`.
3. **Only if the FTP account opens straight into `public_html`** (a deploy-only account from step 1): under the same environment's **Environment variables**, add `FTP_SERVER_DIR` with the value `./`. Otherwise leave it out and the workflow uses `public_html/`.
4. **Do a dry run first.** Actions → Deploy → Run workflow (leave "Dry run" ticked) → approve. Check the log lists the site's files under `public_html` and shows nothing being deleted. Then run it again with "Dry run" unticked, or merge a PR.

Never put the FTP details in the code, a commit, an issue or a PR: this repository is public.

## Page not found

The build makes `404.html`, an on-brand "Page not found" page. The host only shows it if `public_html/.htaccess` tells it to. The site never uploads an `.htaccess` of its own, so this is a one-off step in cPanel:

1. Log in to cPanel and open **File Manager**.
2. Open `public_html`. If you can't see `.htaccess`, click **Settings** (top right), tick **Show Hidden Files (dotfiles)** and save.
3. Right-click `.htaccess` → **Edit**. Add this line on its own, at the end of the file, without changing any other lines:
   ```
   ErrorDocument 404 /404.html
   ```
4. Click **Save Changes**.
5. Check it worked: open `https://iybrid.com.au/this-page-does-not-exist` in a browser. You should see the Iybrid "Page not found" page, not the host's plain error page.

To undo it, delete that line and save.

## Contact form

The contact and support forms send messages through a form provider, so the site stays static and holds no secrets. It's set up for [Formspree](https://formspree.io); any service that accepts a normal form post and replies with JSON (such as Basin or Getform) also works.

**Until the provider is set up, the forms open the visitor's email app** with their message filled in, so nothing is lost.

### Spam protection
- A hidden "honeypot" field (`_gotcha`) that people never see. Bots fill it in, and the site and Formspree both discard those messages.
- Messages sent within 3 seconds of the page opening are refused (people can't fill the form in that fast).
- Formspree's own spam filtering.

No captcha, so no third-party script slows the page. If spam gets through, Formspree can add hCaptcha or reCAPTCHA later.

### One-off setup (repo owner)
1. Create a free Formspree account using the inbox that should receive messages, then **New form**. Copy the form's endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
2. In Formspree's form settings, check that spam filtering is on and the honeypot is enabled.
3. GitHub repo → Settings → Secrets and variables → Actions → **Variables** tab → **New repository variable**: name `CONTACT_FORM_ENDPOINT`, value the endpoint from step 1. It's a variable rather than a secret because the address appears in the page anyway. Use **Repository variables**, not the `production` environment's variables: the build step can't see environment variables.
4. The next deploy builds the forms with it. Send a test message from the live contact page, and confirm it with Formspree the first time (it sends a confirmation email).

To try it locally, copy `.env.example` to `.env` and set `PUBLIC_CONTACT_FORM_ENDPOINT`. The address must start with `https://`, or the forms fall back to the email app.

## Structure

| Path | What it is |
|---|---|
| `src/styles/tokens.css` | Design tokens: colours, type scale, spacing, radii, glass effect, motion |
| `src/styles/global.css` | Base styles and shared primitives (buttons, eyebrow labels, glass card, reveal) |
| `src/layouts/BaseLayout.astro` | Page shell: head, fonts, skip link, nav, CTA band, footer, reveal script |
| `src/components/` | `Nav`, `Footer`, `CtaBand`, `Icon`, `SpecialismPage` (layout for the six specialism pages), `SiteForm` (contact and support forms) |
| `src/data/site.ts` | Navigation links and published contact details |
| `src/pages/` | One file per page |
| `public/og/` | Link-preview images (1200 × 630) for each page, made by `scripts/make-og-images.mjs`. Re-run it after adding a page or changing a page heading |
| `src/pages/sitemap.xml.ts` | Builds `sitemap.xml` from the pages folder, so new pages are listed automatically. `public/robots.txt` points search engines to it |
| `public/brand/` | Logo PNGs (never redraw or recolour). `iybrid-logo.png` and `iybrid-mark.png` are from Luke's source files; `iybrid-logo-white.png` is the white logo from v3, used on dark backgrounds until an official white version exists |
| `public/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` | Made from `iybrid-mark.png`, padded to a square without stretching |
| `Iybrid logo (Source files)/` | Luke's original logo source files |
| `legacy/` | The original v3 site, reference only |

Pages build to flat files (`about.html`, not `about/index.html`) so the v3 URLs keep working on the cPanel host.

Fonts (Inter, Instrument Serif, JetBrains Mono) are self-hosted through Fontsource packages, so no requests go to Google Fonts.

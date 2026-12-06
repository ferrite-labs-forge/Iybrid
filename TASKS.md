# Iybrid website — task list

Work top to bottom. One task per pull request. Tick the box in the same PR.

## Phase 1 — Foundation
- [x] **1. Import and preserve v3.** Move the existing v3 site (6 pages + Python build scripts) into `/legacy/` unchanged. Add a README noting it is reference-only.
- [x] **2. Scaffold Astro.** Create the Astro project, design tokens (colours, type scale, spacing, radii, glass effect) extracted from v3, and shared layout with nav, footer and CTA band matching v3.
- [x] **3. Migrate pages.** Rebuild index, about, services, cyber-security, contact and support in Astro so they visually match v3. Move inline base64 logos to `/public/brand/` files.
- [x] **4. CI checks.** GitHub Actions workflow on every PR: build, link check, Lighthouse CI against the definition-of-done thresholds.
- [x] **5. Deploy pipeline.** GitHub Actions workflow: on merge to `main`, build and upload `dist/` to VentraIP `public_html` over FTPS using SamKirkland/FTP-Deploy-Action. The deploy job must use the GitHub Environment `production` (which holds secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` and requires Luke's approval). Set workflow `permissions: contents: read`, pin third-party actions to a full commit SHA, and never use `pull_request_target`. No delete/mirror mode. Add a manual `workflow_dispatch` trigger and a dry-run option. Document the setup in the README.

## Phase 2 — Content
- [x] **6. Specialism pages.** Create pages for Cloud IaaS/PaaS, Cloud SaaS, Desktop Modernisation, Managed Services and Infrastructure Engineering, using cyber-security as the template. Copy must follow the editorial rules; mark any sentence needing Luke's input with `<!-- LUKE: -->`.
- [x] **7. Candidates page.** A page for ICT professionals looking for contract or permanent roles: how Iybrid works with candidates, security clearance guidance in general terms, and a contact path.
- [x] **8. Employers page.** How Iybrid works with organisations: contract, labour hire and permanent placement, and the engagement process. No client names or metrics.
- [x] **9. Contact form.** Working form with spam protection, configured via environment variables. Document setup in the README.

## Phase 3 — Polish
- [x] **10. SEO.** Unique titles and meta descriptions, Open Graph images, sitemap, robots.txt, LocalBusiness structured data (Canberra).
- [x] **11. Accessibility pass.** Fix everything below AA; add skip link; test with keyboard only.
- [x] **12. Motion pass.** Refine reveal animations and marquee; ensure `prefers-reduced-motion` disables them.
- [x] **13. Editorial audit.** Read every page and list any claim that can't be verified, in the PR, for Luke to approve or remove.

## Backlog
_Agent: add discovered work here rather than doing it unasked._
- [x] **Add the v3 Python build scripts.** `_shared.py` and `build_*.py` weren't in the repo when task 1 moved v3 into `legacy/v3/`. Add them there if they still exist. _Closed 2026-12-06: Luke won't be supplying them; the built v3 pages in `legacy/v3/` are the reference._
- [x] **Check v3 "by-the-numbers" sections.** The v3 home and about pages have "by-the-numbers" sections. During task 3, carry over only facts Luke can verify (such as years of experience), or drop the section. _Done in task 3: kept 17+ years and 6 specialisms; dropped "100%" and "1:1"; removed the home and cyber security number sections, kept a two-fact version on About._
- [x] **White logo for dark backgrounds.** Luke's logo files (navy wordmark) don't show on the dark nav and footer, so the layout still uses the white logo taken from v3 (`public/brand/iybrid-logo-white.png`), which has a different dot colour and a dotted swoosh. Replace it once Luke has an official white version. _Closed 2026-12-06: Luke has no other logo files for now, so the v3 white logo stays._
- [x] **Footer details.** v3 had a placeholder phone number, `#` links for LinkedIn, X, Privacy and Terms, and a newsletter form that didn't send anything. These were left out of the Astro footer. Add them back once the real URLs, number and documents exist. No ABN for now (Luke, 2026-12-05). _Closed 2026-12-06: Luke has no social links or phone number to add, and no newsletter. A short privacy page was added and linked from the footer and forms; no terms page._
- [ ] **Check site colours against the logo.** Luke's logo files use navy `#1F3A70` and blue `#25AAE1`; the v3 palette (now in `tokens.css`) uses `#0A0E1A` and cyan `#00C4CC`. Ask Luke whether the site palette should move closer to the logo.
- [x] **Support emergency line.** v3's support page offered an after-hours emergency phone line with a placeholder number. Task 3 replaced that card with a "New enquiries" card. Add it back only if Iybrid will run an emergency line, with the real number. _Closed 2026-12-06: no after-hours line (Luke)._
- [x] **Claims for Luke to confirm (task 13).** Kept from v3 in task 3 but not checked: "within one business day" replies, business hours 8:30 to 5:30, experience placing security-cleared candidates, working across government and private sector, "federal and enterprise environments" on the home hero card, and the cyber security "Why this matters" tiles. _Task 13 (2026-12-06): every page re-read; the full list of claims to approve, soften or remove is in the task 13 pull request. Change copy once Luke has answered._ _Done 2026-12-06: Luke chose all the suggested changes; business hours removed, "Australian Owned & Operated" kept, references and labour hire payroll confirmed, all specialism areas kept._
- [x] **Make the PR checks required.** Once task 4's checks have run on a PR, Luke can turn on branch protection for `main` (Settings → Branches) and mark "Build (no warnings)", "Link check" and "Lighthouse" as required, so a PR can't be merged while one is failing. _Done 2026-12-06: Luke turned on required status checks for `main` (Build (no warnings), Link check, Lighthouse)._
- [ ] **Dev-tool audit warnings.** `npm audit` reports 5 moderate issues in packages used only by the link checker and Lighthouse CI (old `glob`, `minimatch`, `rimraf`). They never ship to the website. Recheck when `@lhci/cli` or `linkinator` release updates.
- [x] **First live publish.** _Done 2026-12-06: Luke set up the `production` environment (required reviewer, FTP secrets, `FTP_SERVER_DIR`), dry runs passed, and the first real upload went to `public_html` with nothing deleted._
- [x] **Ideas from other recruiter sites.** Luke asked what we could learn from other Canberra recruiter and defence sites (2026-12-06). _Done 2026-12-06: facts strip under the home page heading, links that open the contact form on the right topic (`contact.html?interest=<key>`), a CV promise on the candidates page, and clearer candidate steps including interview feedback._
- [x] **Clearance processing times.** On the candidates clearance section, link to AGSVA's published typical processing times rather than quoting numbers that can go out of date. _Done 2026-12-06: links to agsva.gov.au/applicants/timeframes; no numbers quoted._
- [x] **Candidate resources.** A short page of practical tips, such as CV and interview advice for ICT roles. Plain guidance only, no claims about results. _Done 2026-12-06: `/candidate-tips.html` (CV tips, interview tips, questions to ask before accepting a role), linked from the candidates page and footer. Original wording, informed by general advice on SEEK and recruiter sites._
- [x] **Candidate register-interest form.** Add a short form on the candidates page for people to register interest. _Done 2026-12-06: form on the candidates page (name, email, optional phone, area, type of work, optional clearance level, message). No CV upload, to stay on Formspree's free plan; we ask for a CV after first contact (Luke). Privacy page lists the new fields._
- [ ] **Contractor benefits.** Once payroll is running, add a short section for contractors on how pay and superannuation work through Iybrid. Only include what's actually in place.
- [x] **Contact form provider.** _Done 2026-12-06: Luke set up Formspree and added the `CONTACT_FORM_ENDPOINT` repository variable; the live contact form sends messages (tested by Luke)._

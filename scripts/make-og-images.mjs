/**
 * Makes the link-preview images (Open Graph, 1200 × 630) in public/og/, one per page plus default.jpg.
 * The images are committed, so this only needs re-running when a page is added or a heading changes.
 *
 *   npm install --no-save playwright && npx playwright install chromium   # first time only
 *   node scripts/make-og-images.mjs
 *
 * Uses the white logo exactly as supplied and the site's own fonts from node_modules.
 */
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// CommonJS lookup so a globally installed Playwright works too (NODE_PATH=$(npm root -g)).
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const b64 = (p) => readFileSync(join(root, p)).toString('base64');

// slug = page file name without .html. Put the accent word in *asterisks*.
const pages = [
  { slug: 'default', eyebrow: 'ICT recruitment · Canberra', title: 'People-first ICT *recruitment*.' },
  { slug: 'index', eyebrow: 'ICT labour hire and recruitment · Canberra', title: 'We match ICT *people* with ICT jobs.' },
  { slug: 'about', eyebrow: 'About Iybrid', title: 'ICT hiring, by someone from *inside* ICT.' },
  { slug: 'services', eyebrow: 'Areas we cover', title: 'Six areas of ICT we *recruit* for.' },
  { slug: 'cyber-security', eyebrow: 'Cyber Security', title: 'Protect your organisation with *expert* talent.' },
  { slug: 'cloud-iaas-paas', eyebrow: 'Cloud IaaS & PaaS', title: 'Cloud expertise, *delivered* to you.' },
  { slug: 'cloud-saas', eyebrow: 'Cloud SaaS', title: 'SaaS professionals who *deliver*.' },
  { slug: 'desktop-modernisation', eyebrow: 'Desktop Modernisation', title: 'Modern workplaces, *skilled* hands.' },
  { slug: 'managed-services', eyebrow: 'Managed Services', title: 'Reliable services, *dependable* people.' },
  { slug: 'infrastructure-engineering', eyebrow: 'Infrastructure Engineering', title: 'Built to last. *Engineered* to scale.' },
  { slug: 'employers', eyebrow: 'For employers', title: 'The right ICT people, the *right* way.' },
  { slug: 'candidates', eyebrow: 'For candidates', title: 'Your next ICT role, found *together*.' },
  { slug: 'contact', eyebrow: 'Contact', title: 'Send us a *message*.' },
  { slug: 'support', eyebrow: 'Support', title: 'We’re here when you *need* us.' },
  { slug: 'privacy', eyebrow: 'Privacy', title: 'Your *privacy*.' },
  { slug: 'candidate-tips', eyebrow: 'Candidate tips', title: 'CV and interview *tips*.' },
  { slug: 'government-hiring', eyebrow: 'Guide for government hirers', title: 'Hiring ICT people in *government*.' },
];

const fonts = `
  @font-face { font-family: Inter; src: url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'Instrument Serif'; font-style: italic; src: url(data:font/woff2;base64,${b64('node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')}) format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; src: url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 800; }`;
const logo = `data:image/png;base64,${b64('public/brand/iybrid-logo-white.png')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = (p) => `<!doctype html><html><head><style>${fonts}
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter; color: #fff;
    background: radial-gradient(ellipse at 25% 35%, rgba(37,170,225,.16) 0%, transparent 50%),
                radial-gradient(ellipse at 85% 85%, rgba(31,58,112,.6) 0%, transparent 60%), #12234a; }
  .grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px); background-size: 80px 80px;
    -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%); }
  .wrap { position: relative; height: 100%; padding: 72px 88px; display: flex; flex-direction: column; justify-content: space-between; }
  .logo { height: 72px; width: auto; align-self: flex-start; }
  .eyebrow { font-family: 'JetBrains Mono'; font-size: 24px; letter-spacing: .12em; text-transform: uppercase; color: #4bbbe9; margin-bottom: 28px; }
  h1 { font-size: 76px; font-weight: 700; line-height: 1.02; letter-spacing: -0.035em; max-width: 980px; }
  em { font-family: 'Instrument Serif'; font-style: italic; font-weight: 400; letter-spacing: -0.01em;
    background: linear-gradient(135deg, #4bbbe9 0%, #8fd2f0 100%); -webkit-background-clip: text; color: transparent; padding-right: .06em; }
  .foot { font-size: 22px; color: rgba(255,255,255,.65); }
</style></head><body><div class="grid"></div><div class="wrap">
  <img class="logo" src="${logo}" alt="">
  <div><p class="eyebrow">${esc(p.eyebrow)}</p><h1>${esc(p.title).replace(/\*(.+?)\*/g, '<em>$1</em>')}</h1></div>
  <p class="foot">iybrid.com.au</p>
</div></body></html>`;

mkdirSync(join(root, 'public/og'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of pages) {
  await page.setContent(html(p), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, `public/og/${p.slug}.jpg`), type: 'jpeg', quality: 85 });
  console.log(`public/og/${p.slug}.jpg`);
}
await browser.close();

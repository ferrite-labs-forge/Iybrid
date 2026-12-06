/**
 * sitemap.xml, built from the files in src/pages so new pages are included automatically.
 * Uses the real .html addresses (the site is built with build.format 'file'). Leaves out 404.
 */
import type { APIRoute } from 'astro';
import { site } from '../data/site';

const pages = Object.keys(import.meta.glob('./*.astro'))
  .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
  // The "Page not found" page isn't a real page for search engines.
  .filter((name) => name !== '404')
  .map((name) => (name === 'index' ? '/' : `/${name}.html`))
  .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

export const GET: APIRoute = () => {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

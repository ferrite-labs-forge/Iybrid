# Iybrid Website

Modern, mobile-responsive website for Iybrid — Australian ICT recruitment and labour hire.

## What's included

| File | Purpose |
|---|---|
| `index.html` | Home — hero, capabilities, why-Iybrid, by-the-numbers, CTA |
| `services.html` | All 6 services with detail sections (anchors: `#cyber`, `#cloud`, `#saas`, `#desktop`, `#managed`, `#infra`) |
| `cyber-security.html` | Cyber security specialist page |
| `about.html` | About, story, by-the-numbers, values, how-we-work |
| `contact.html` | Contact form + details + "let's grab a coffee" CTA |
| `support.html` | Support, emergency line, FAQ, support request form |

## Design system

- **Typography**: Inter (sans) + Instrument Serif (italic accent) + JetBrains Mono (labels) via Google Fonts
- **Icons**: Tabler Icons webfont via jsDelivr CDN
- **Brand**: Deep navy (#0A0E1A) + cyan (#00C4CC) — matches your logo
- **Logo**: Embedded as base64 inline image — works without external CDN
- **Self-contained**: Each HTML file is fully standalone (CSS + JS + logo inline)

## Features

- Fully mobile responsive (breakpoints at 980 / 880 / 600 / 500 px)
- Floating glassmorphism nav with scroll-based behaviour
- Hamburger menu on mobile
- Scroll-triggered reveal animations (IntersectionObserver)
- Marquee strip of capabilities on home & services pages
- FAQ accordion on support page
- Working contact forms (placeholder submit — needs backend)
- Active page highlighted in nav
- Breadcrumb navigation on interior pages
- Smooth hover micro-interactions throughout

## What's NOT in this site (intentionally)

- **No testimonials or client stories** — removed to avoid any misleading claims. Add real ones once you have permission to publish them.
- **No fabricated metrics** — stats are limited to verifiable facts (years of experience, number of specialisms, etc.)

## Still to do before going live

1. **Phone number** — replace `+61 2 XXXX XXXX` across all pages
2. **Email confirmation** — confirm `hello@iybrid.com.au` is correct
3. **ABN** — add to footer if required
4. **Social links** — add LinkedIn and other social URLs in footer
5. **Form backend** — connect forms to Formspree, EmailJS, or your own endpoint
6. **Privacy Policy & Terms** — link to actual documents in footer
7. **Favicon** — add a favicon (the cyan "y" dot from your logo would work nicely)
8. **Open Graph image** — add for social sharing
9. **Real testimonials** — add a testimonials section back once you have real, permissioned quotes

## Deployment

Upload all `.html` files to your web host. No build step required.

For VIPsites: each page can be uploaded individually, or paste the HTML into a custom code block.

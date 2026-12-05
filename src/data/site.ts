/**
 * Site-wide navigation and contact details, shared by the nav, footer and CTA band.
 * Paths keep the v3 file names (about.html etc.) so existing URLs keep working.
 */
export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  name: 'Iybrid',
  legalName: 'Iybrid Pty Ltd',
  url: 'https://iybrid.com.au',
  email: 'hello@iybrid.com.au',
  location: 'Canberra, ACT',
  tagline:
    'A people-first ICT recruitment and labour hire company built on more than 17 years of industry experience.',
};

/** Main navigation, in v3 order. The contact link is rendered separately as the CTA. */
export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services.html' },
  { label: 'Cyber Security', href: '/cyber-security.html' },
  { label: 'About', href: '/about.html' },
  { label: 'Support', href: '/support.html' },
];

export const contactLink: NavLink = { label: 'Contact', href: '/contact.html' };

export const footerServices: NavLink[] = [
  { label: 'All services', href: '/services.html' },
  { label: 'Cyber Security', href: '/cyber-security.html' },
  { label: 'Cloud IaaS/PaaS', href: '/services.html#cloud' },
  { label: 'Cloud SaaS', href: '/services.html#saas' },
  { label: 'Desktop Modernisation', href: '/services.html#desktop' },
  { label: 'Managed Services', href: '/services.html#managed' },
  { label: 'Infrastructure Engineering', href: '/services.html#infra' },
];

export const footerCompany: NavLink[] = [
  { label: 'About', href: '/about.html' },
  { label: 'Values', href: '/about.html#values' },
  { label: 'Support', href: '/support.html' },
  { label: 'Contact', href: '/contact.html' },
];

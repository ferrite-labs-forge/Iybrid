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
    'An ICT labour hire and recruitment business in Canberra, founded by an ICT professional with more than 17 years in the industry.',
};

/**
 * Main navigation. v3 order, with Employers and Candidates added (tasks 7 and 8). Cyber Security was
 * dropped from the menu to make room; it and the other five specialisms are linked from Services.
 * Support is for people already working with Iybrid, so it's linked from the footer instead.
 * The contact link is rendered separately as the CTA.
 */
export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Areas we cover', href: '/services.html' },
  { label: 'Employers', href: '/employers.html' },
  { label: 'Candidates', href: '/candidates.html' },
  { label: 'About', href: '/about.html' },
];

export const contactLink: NavLink = { label: 'Contact us', href: '/contact.html' };

export const footerServices: NavLink[] = [
  { label: 'All areas', href: '/services.html' },
  { label: 'Cyber Security', href: '/cyber-security.html' },
  { label: 'Cloud IaaS/PaaS', href: '/cloud-iaas-paas.html' },
  { label: 'Cloud SaaS', href: '/cloud-saas.html' },
  { label: 'Desktop Modernisation', href: '/desktop-modernisation.html' },
  { label: 'Managed Services', href: '/managed-services.html' },
  { label: 'Infrastructure Engineering', href: '/infrastructure-engineering.html' },
];

export const footerCompany: NavLink[] = [
  { label: 'About', href: '/about.html' },
  { label: 'Employers', href: '/employers.html' },
  { label: 'Government hiring guide', href: '/government-hiring.html' },
  { label: 'Candidates', href: '/candidates.html' },
  { label: 'Candidate tips', href: '/candidate-tips.html' },
  { label: 'Values', href: '/about.html#values' },
  { label: 'Support', href: '/support.html' },
  { label: 'Contact', href: '/contact.html' },
  { label: 'Privacy', href: '/privacy.html' },
];

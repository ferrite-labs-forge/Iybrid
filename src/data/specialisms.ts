/**
 * The six ICT specialisms, used by the home page list, the services page and the marquee strip.
 * Summaries are the v3 home page card copy; "covers" lists the main areas under each one. Each links to its own specialism page.
 */
import type { IconName } from './icons';
import type { SpecialismSlug } from './specialism-art';

export interface Specialism {
  name: string;
  slug: SpecialismSlug;
  href: string;
  icon: IconName;
  summary: string;
  covers: string[];
}

export const specialisms: Specialism[] = [
  {
    name: 'Cyber Security',
    slug: 'cyber-security',
    href: '/cyber-security.html',
    icon: 'shield-lock',
    summary:
      "Tailored personnel to protect your organisation's critical assets, from threat detection to compliance.",
    covers: ['Threat detection', 'Compliance', 'Assessments', 'GRC'],
  },
  {
    name: 'Cloud IaaS & PaaS',
    slug: 'cloud-iaas-paas',
    href: '/cloud-iaas-paas.html',
    icon: 'cloud-computing',
    summary: 'Engineers for secure cloud migrations, environment optimisation and compliance.',
    covers: ['Azure', 'AWS', 'Migrations', 'Cloud security'],
  },
  {
    name: 'Cloud SaaS',
    slug: 'cloud-saas',
    href: '/cloud-saas.html',
    icon: 'apps',
    summary: 'SaaS specialists across Microsoft 365, ServiceNow and the full collaboration stack.',
    covers: ['Microsoft 365', 'SaaS migrations', 'Advanced configuration'],
  },
  {
    name: 'Desktop Modernisation',
    slug: 'desktop-modernisation',
    href: '/desktop-modernisation.html',
    icon: 'device-laptop',
    summary: 'Professionals modernising end-user environments at enterprise scale with Intune and AVD.',
    covers: ['Microsoft Intune', 'Azure Virtual Desktop', 'Endpoint security', 'Windows migrations'],
  },
  {
    name: 'Managed Services',
    slug: 'managed-services',
    href: '/managed-services.html',
    icon: 'settings',
    summary: 'Application delivery and service operations professionals across virtualised and cloud-native stacks.',
    covers: ['Service desk', 'Application delivery', 'Monitoring and operations'],
  },
  {
    name: 'Infrastructure Engineering',
    slug: 'infrastructure-engineering',
    href: '/infrastructure-engineering.html',
    icon: 'network',
    summary: 'Engineers designing and operating robust IT environments: on-premises, hybrid and cloud-native.',
    covers: ['Networking', 'Server and storage', 'Backup and DR', 'Hybrid infrastructure'],
  },
];

/** Services page marquee: the six specialisms by name. */
export const servicesMarqueeItems: { icon: IconName; text: string }[] = [
  { icon: 'shield-check', text: 'Cyber Security' },
  { icon: 'cloud', text: 'Cloud IaaS & PaaS' },
  { icon: 'apps', text: 'Cloud SaaS' },
  { icon: 'device-laptop', text: 'Desktop Modernisation' },
  { icon: 'settings', text: 'Managed Services' },
  { icon: 'network', text: 'Infrastructure Engineering' },
];

/**
 * Tiles for the "how we work" panel on the five newer specialism pages (task 6).
 * Kept to facts already on the site: ICT-only focus, the engagement types, Canberra base.
 */
export const howWeWorkTiles: { icon: IconName; title: string; text: string }[] = [
  { icon: 'heart-handshake', title: 'People first', text: 'We take time to understand the role, the team and the person' },
  { icon: 'users', title: 'ICT only', text: 'We recruit across six ICT specialisms and nothing else' },
  { icon: 'file-certificate', title: 'Contract or permanent', text: 'Contract, labour hire and permanent placements' },
  { icon: 'map-pin', title: 'Canberra based', text: 'Local knowledge of the Canberra ICT market' },
];

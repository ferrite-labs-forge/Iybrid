/**
 * The six ICT specialisms, used by the home page cards and the marquee strips.
 * Summaries are the v3 home page card copy. Anchors match the sections on services.html.
 */
import type { IconName } from './icons';

export interface Specialism {
  name: string;
  href: string;
  icon: IconName;
  summary: string;
}

export const specialisms: Specialism[] = [
  {
    name: 'Cyber Security',
    href: '/cyber-security.html',
    icon: 'shield-lock',
    summary:
      "Tailored personnel to protect your organisation's critical assets, from threat detection to compliance.",
  },
  {
    name: 'Cloud IaaS & PaaS',
    href: '/services.html#cloud',
    icon: 'cloud-computing',
    summary: 'Expert engineers for secure cloud migrations, environment optimisation and compliance.',
  },
  {
    name: 'Cloud SaaS',
    href: '/services.html#saas',
    icon: 'apps',
    summary: 'SaaS specialists across Microsoft 365, ServiceNow and the full collaboration stack.',
  },
  {
    name: 'Desktop Modernisation',
    href: '/services.html#desktop',
    icon: 'device-laptop',
    summary: 'Professionals modernising end-user environments at enterprise scale with Intune and AVD.',
  },
  {
    name: 'Managed Services',
    href: '/services.html#managed',
    icon: 'settings',
    summary: 'Application delivery and service operations professionals across virtualised and cloud-native stacks.',
  },
  {
    name: 'Infrastructure Engineering',
    href: '/services.html#infra',
    icon: 'network',
    summary: 'Engineers designing and operating robust IT environments: on-premises, hybrid and cloud-native.',
  },
];

/** Home page marquee (v3 wording). */
export const marqueeItems: { icon: IconName; text: string }[] = [
  { icon: 'shield-check', text: 'Cyber Security Specialists' },
  { icon: 'cloud', text: 'Cloud IaaS, PaaS & SaaS' },
  { icon: 'server', text: 'Infrastructure Engineering' },
  { icon: 'device-desktop', text: 'Desktop Modernisation' },
  { icon: 'settings', text: 'Managed Services' },
  { icon: 'building', text: 'Australian Owned & Operated' },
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

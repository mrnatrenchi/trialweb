export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'architecture', label: 'Architecture', href: '#architecture' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'engagements', label: 'Engagements', href: '#engagements' },
];

export const SITE_META = {
  companyName: '4PATH',
  tagline: 'Software engineering for teams that care how systems are built.',
  contactEmailPlaceholder: '[INSERT REAL CONTACT EMAIL]',
  locationPlaceholder: '[INSERT REAL LOCATION / TIMEZONE]',
  githubPlaceholder: '[INSERT REAL GITHUB URL]',
  linkedinPlaceholder: '[INSERT REAL LINKEDIN URL]',
  copyrightYear: 2026,
} as const;

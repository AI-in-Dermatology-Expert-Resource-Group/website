export const SITE = {
  name: 'AI in Dermatology Expert Resource Group',
  short: 'AAD AI ERG',
  tagline: 'Plain-language education on machine learning and how it is changing dermatology.',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/learning/', label: 'Learning' },
  { href: '/papers/', label: 'Papers' },
  { href: '/datasets/', label: 'Datasets' },
];

export const REFERENCE = [
  { href: '/learn/', label: 'AI & ML basics' },
  { href: '/applications/', label: 'Applications' },
  { href: '/resources/', label: 'Resources' },
  { href: '/glossary/', label: 'Glossary' },
  { href: '/about/', label: 'About' },
];

export function url(path: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}

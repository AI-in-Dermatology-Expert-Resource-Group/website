export const SITE = {
  name: 'AI in Dermatology Expert Resource Group',
  short: 'AI in Derm',
  tagline: 'Plain-language education on machine learning and how it is changing dermatology.',
  contactEmail: '', // add a group email to show a contact link on the About page
};

export const NAV = [
  { href: '/learn/', label: 'AI & ML basics' },
  { href: '/applications/', label: 'Applications' },
  { href: '/resources/', label: 'Resources' },
  { href: '/glossary/', label: 'Glossary' },
  { href: '/about/', label: 'About' },
];

/** Prefix a site-relative path with the deploy base (needed on GitHub Pages). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

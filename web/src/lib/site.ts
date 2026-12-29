export const SITE_NAME = 'Awesome Digital Tools';
export const SITE_ORIGIN = 'https://zer-0ne.github.io';
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
export const REPO_URL = 'https://github.com/Zer-0ne/awesome-digital-tools';
export const REPO_BLOB = `${REPO_URL}/blob/main`;

/** Prefix a public asset path with the deployment base path. */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const NAV: { label: string; href: string }[] = [
  { label: 'Tools', href: '/tools' },
  { label: 'Categories', href: '/categories' },
  { label: 'Collections', href: '/collections' },
  { label: 'Comparisons', href: '/comparisons' },
  { label: 'Data', href: '/data' },
  { label: 'Docs', href: '/docs' },
  { label: 'About', href: '/about' },
];

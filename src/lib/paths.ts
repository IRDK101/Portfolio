const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the site's base path. Always ends with a slash for pages. */
export function href(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = /\.[a-z0-9]+$/i.test(clean) || clean.endsWith('/') ? clean : `${clean}/`;
  return `${base}${withSlash}`;
}

/** Absolute URL for sharing, OG tags and feeds. */
export function absolute(path: string, site: URL | undefined): string {
  return new URL(href(path), site ?? 'https://irdk101.github.io').toString();
}

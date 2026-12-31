/**
 * Prefix an internal path with the configured base path so links and assets
 * resolve correctly whether the site is served from "/" (user page) or
 * "/<repo>/" (project page). Always use this for internal hrefs and
 * `public/` asset references.
 *
 *   withBase('/apps')            -> '/repo/apps/'
 *   withBase('/icons/logo.svg')  -> '/repo/icons/logo.svg'
 *
 * Page paths get a trailing slash: GitHub Pages redirects `/apps` to `/apps/`,
 * so links and canonicals without it point search engines at a redirect.
 * Paths whose last segment has a file extension are left alone.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL; // e.g. "/" or "/repo/"
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const isFile = /\.[^/]+$/.test(normalizedPath);
  const slash = isFile || normalizedPath.endsWith('/') ? '' : '/';
  return `${normalizedBase}${normalizedPath}${slash}`;
}

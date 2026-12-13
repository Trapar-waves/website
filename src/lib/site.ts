/**
 * Brand constants and URL helpers.
 *
 * Every public asset lives under the site's base path (`/website`), so URLs must
 * always be built through these helpers. `new URL(asset, Astro.site)` silently
 * drops the base and is the bug this module exists to prevent.
 */
export const SITE_NAME = 'Trapar Waves';

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');
const ORIGIN = new URL(import.meta.env.SITE ?? 'https://trapar-waves.github.io/website').origin;

/** Site-root-relative path that keeps the configured base: `/website/docs/`. */
export function linkPath(path = '/'): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Absolute URL for canonical/OG/JSON-LD tags. */
export function assetUrl(path = '/'): string {
  return new URL(linkPath(path), ORIGIN).href;
}

/** The request path with the base prefix and any trailing slash normalized away. */
function stripBase(pathname: string): string {
  const rest = pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) : pathname;
  if (!rest || rest === '/') return '/';
  const trimmed = rest.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function langFromPath(pathname: string): 'en' | 'zh' {
  const rest = stripBase(pathname);
  return rest === '/zh' || rest.startsWith('/zh/') ? 'zh' : 'en';
}

/** `/website/templates/x/` ↔ `/website/zh/templates/x/`. */
export function switchLangPath(pathname: string): string {
  const rest = stripBase(pathname);
  if (rest === '/zh' || rest.startsWith('/zh/')) {
    return `${BASE_PATH}${rest.slice(3) || '/'}`;
  }
  return `${BASE_PATH}/zh${rest}`;
}

/** Absolute, trailing-slash-normalized URL for a path. */
export function canonicalUrl(pathname: string): string {
  const rest = stripBase(pathname);
  return assetUrl(rest === '/' ? '/' : `${rest}/`);
}

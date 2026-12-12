/**
 * Where the site is published. Change SITE_URL here (only) to move it, e.g.
 * to a custom domain: links, canonical/og URLs, JSON-LD, sitemap, robots.txt,
 * CV links and Vite's `base` all derive from it.
 */
export const SITE_URL = 'https://ulpio.github.io/Portifolio-ReactJS';

/** Path prefix the site is served under, with leading and trailing slash. */
export const BASE_PATH = new URL(`${SITE_URL}/`).pathname;

/** Short form for printed contact lines. */
export const SITE_LABEL = SITE_URL.replace(/^https?:\/\//, '');

/** URL of a file in public/, under the base path. */
export const asset = (p) => `${BASE_PATH}${p.replace(/^\//, '')}`;

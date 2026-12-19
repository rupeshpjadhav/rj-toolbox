// Sitemap <lastmod> dates. A page's date changes only when its content changed since the last deploy,
// because search engines stop trusting dates that change on every release.

/** Removes the parts of a page that change on every build without the content changing. */
export const normalisePage = (html) =>
  html
    .replace(/\/assets\/[^"'\s)]+/g, '') // hashed bundle names change on every build
    .replace(/©\s*\d{4}/g, '©'); // the footer year

/** Reads { url: lastmod } from an existing sitemap. */
export const parseSitemapDates = (xml) =>
  Object.fromEntries([...xml.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]));

/** The HTML file that serves a URL, e.g. https://site/about/ -> about/index.html. */
export const pageFileFor = (url, site) => (url === `${site}/` ? 'index.html' : `${url.slice(site.length + 1)}index.html`);

/**
 * The lastmod for one URL.
 * current / previous: the page HTML in this build and in the deployed site (null if missing).
 * previousDates: lastmod values from the deployed sitemap.
 * Returns today when the page is new or changed, otherwise the date it was last changed.
 */
export const chooseLastmod = ({ url, current, previous, previousDates, today }) => {
  if (current == null || previous == null) return today;
  if (normalisePage(current) !== normalisePage(previous)) return today;
  return previousDates[url] ?? today;
};

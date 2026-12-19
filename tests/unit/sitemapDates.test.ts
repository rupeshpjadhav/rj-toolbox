import { describe, expect, it } from 'vitest';
import { chooseLastmod, normalisePage, pageFileFor, parseSitemapDates } from '../../lib/sitemapDates.js';

const SITE = 'https://rj-toolkit.com';
const TODAY = '2026-12-20';
const OLD = '2026-01-05';

describe('sitemap dates', () => {
  it('ignores hashed asset names and the footer year when comparing pages', () => {
    const a = '<script src="/assets/index-AAA.js"></script><footer>© 2026 Rupesh</footer>';
    const b = '<script src="/assets/index-BBB.js"></script><footer>© 2027 Rupesh</footer>';
    expect(normalisePage(a)).toBe(normalisePage(b));
  });

  it('still sees a real content change', () => {
    expect(normalisePage('<h1>Old</h1>')).not.toBe(normalisePage('<h1>New</h1>'));
  });

  it('keeps the old date when the page did not change', () => {
    const html = '<h1>About</h1><script src="/assets/index-AAA.js"></script>';
    const date = chooseLastmod({
      url: `${SITE}/about/`,
      current: html.replace('index-AAA', 'index-ZZZ'),
      previous: html,
      previousDates: { [`${SITE}/about/`]: OLD },
      today: TODAY,
    });
    expect(date).toBe(OLD);
  });

  it('uses today when the page content changed', () => {
    const date = chooseLastmod({
      url: `${SITE}/about/`,
      current: '<h1>About, updated</h1>',
      previous: '<h1>About</h1>',
      previousDates: { [`${SITE}/about/`]: OLD },
      today: TODAY,
    });
    expect(date).toBe(TODAY);
  });

  it('uses today for a new page, or when there is no previous deploy', () => {
    expect(chooseLastmod({ url: `${SITE}/new/`, current: '<h1>x</h1>', previous: null, previousDates: {}, today: TODAY })).toBe(TODAY);
    expect(chooseLastmod({ url: `${SITE}/about/`, current: '<h1>x</h1>', previous: '<h1>x</h1>', previousDates: {}, today: TODAY })).toBe(TODAY);
  });

  it('maps URLs to their HTML files', () => {
    expect(pageFileFor(`${SITE}/`, SITE)).toBe('index.html');
    expect(pageFileFor(`${SITE}/about/`, SITE)).toBe('about/index.html');
    expect(pageFileFor(`${SITE}/csv-json-converter/`, SITE)).toBe('csv-json-converter/index.html');
  });

  it('reads dates from an existing sitemap', () => {
    const xml = `<urlset>\n  <url><loc>${SITE}/about/</loc><lastmod>${OLD}</lastmod></url>\n</urlset>`;
    expect(parseSitemapDates(xml)).toEqual({ [`${SITE}/about/`]: OLD });
  });
});

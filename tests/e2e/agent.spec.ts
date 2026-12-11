import { expect, test } from '@playwright/test';

// Machine-readable discovery: JSON-LD, llms.txt, Markdown homepage, robots.txt Content-Signal.

test('the homepage JSON-LD describes the author as a Person with sameAs and email', async ({ page }) => {
  await page.goto('/');
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const nodes = blocks.flatMap(b => JSON.parse(b) as Array<Record<string, unknown>>);
  const person = nodes.find(n => n['@type'] === 'Person');
  expect(person, 'Person node present').toBeTruthy();
  expect(person!.name).toBe('Rupesh Jadhav');
  expect(person!.sameAs).toEqual(['https://www.linkedin.com/in/rupeshj/']);
  expect(person!.email).toBe('rupeshpjadhav@gmail.com');
  const website = nodes.find(n => n['@type'] === 'WebSite') as { author: { '@id': string } };
  expect(website.author['@id']).toBe(person!['@id']);
});

test('llms.txt summarises the site and links every tool and key page', async ({ request }) => {
  const res = await request.get('/llms.txt');
  expect(res.status()).toBe(200);
  const text = await res.text();
  expect(text.startsWith('# My Toolbox')).toBe(true);
  for (const path of ['/test-data-generator/', '/password-generator/', '/yaml-validator/', '/guides/', '/about/', '/contact/']) {
    expect(text).toContain(`https://rj-toolkit.com${path}`);
  }
});

test('index.md is the Markdown version of the homepage', async ({ request }) => {
  const res = await request.get('/index.md');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('## Tools');
});

test('robots.txt declares the Content-Signal policy', async ({ request }) => {
  const text = await (await request.get('/robots.txt')).text();
  expect(text).toContain('Content-Signal: search=yes, ai-train=no');
});

// These depend on Apache rules in .htaccess, which only the live host applies.
test('@live @host homepage advertises llms.txt and its Markdown alternate in a Link header', async ({ request }) => {
  const res = await request.get('/');
  const link = res.headers()['link'] ?? '';
  // Quotes around rel values are optional in the Link syntax, so accept either form.
  expect(link).toMatch(/<\/llms\.txt>;\s*rel="?describedby"?/);
  expect(link).toMatch(/<\/index\.md>;\s*rel="?alternate"?/);
});

test('@live @host a client asking for text/markdown gets the Markdown homepage', async ({ request }) => {
  const res = await request.get('/', { headers: { Accept: 'text/markdown' } });
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('text/markdown');
  expect(await res.text()).toContain('# My Toolbox');
});

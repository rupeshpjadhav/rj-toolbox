import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Changes from the SEO audit: FAQ markup, guides list markup, grouped homepage, H1 wording.
const data = JSON.parse(readFileSync(fileURLToPath(new URL('../../lib/toolPages.json', import.meta.url)), 'utf8'));
const tools = (data as { tools: Array<{ slug: string; h1: string; faqs: unknown[] }> }).tools;

const jsonLdOf = async (page: import('@playwright/test').Page) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(b => JSON.parse(b) as Array<Record<string, any>>);

test('each tool page with FAQs has FAQPage markup matching the visible questions', async ({ page }) => {
  for (const t of tools.filter(x => x.faqs.length > 0)) {
    await page.goto(`/${t.slug}/`);
    const faq = (await jsonLdOf(page)).find(n => n['@type'] === 'FAQPage');
    expect(faq, `${t.slug} FAQPage`).toBeTruthy();
    expect(faq!.mainEntity).toHaveLength(t.faqs.length);
    for (const q of faq!.mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>) {
      expect(q.name.length).toBeGreaterThan(5);
      expect(q.acceptedAnswer.text).not.toMatch(/<[a-z]/i);
    }
  }
});

test('the guides page lists every tool in a CollectionPage', async ({ page }) => {
  await page.goto('/guides/');
  const node = (await jsonLdOf(page)).find(n => n['@type'] === 'CollectionPage');
  expect(node, 'CollectionPage present').toBeTruthy();
  expect(node!.mainEntity.itemListElement).toHaveLength(tools.length);
});

test('the homepage groups the tools by task, with each tool in exactly one group', async ({ page }) => {
  await page.goto('/');
  const headings = await page.locator('section[aria-labelledby="all-tools"] h3').allTextContents();
  expect(headings).toEqual([
    'Generate test data and secrets',
    'Convert data',
    'Format and validate code',
    'Compare and transform text',
  ]);
  for (const t of tools) {
    await expect(page.locator(`section a[href="/${t.slug}/"]`)).toHaveCount(1);
  }
});

test('the audited tools use the new H1 wording', async ({ page }) => {
  for (const [slug, h1] of [
    ['test-data-generator', 'Test Data Generator for JSON, CSV and SQL'],
    ['password-generator', 'Secure Random Password Generator'],
    ['csv-json-converter', 'CSV to JSON Converter Online'],
    ['json-formatter', 'Free JSON Formatter and Validator Online'],
  ] as const) {
    await page.goto(`/${slug}/`);
    await expect(page.locator('h1')).toHaveText(h1);
  }
});

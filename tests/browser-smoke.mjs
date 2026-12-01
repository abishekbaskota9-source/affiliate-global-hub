import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const baseUrl = (process.env.BASE_URL || 'https://affiliate-global-hub-live-git-draft-a026ec-abishekbaskota9-1237.vercel.app').replace(/\/$/, '');
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const pageErrors = [];
page.on('pageerror', error => pageErrors.push(error.message));

try {
  const home = await page.goto(baseUrl, { waitUntil: 'networkidle', timeout: 60000 });
  assert.equal(home?.status(), 200, 'Homepage should return HTTP 200');
  assert.match(await page.title(), /AFFILIATE GLOBAL HUB/i, 'Homepage title should identify the brand');
  assert.ok(await page.getByRole('link', { name: /Partner directory/i }).count(), 'Homepage should link to the partner directory');

  const api = await page.request.get(baseUrl + '/api/partner-research');
  assert.equal(api.status(), 200, 'Partner research API should return HTTP 200');
  const payload = await api.json();
  assert.ok(Array.isArray(payload.partners), 'Partner API should return a partners array');
  assert.ok(payload.partners.length >= 5, 'At least five researched partner records should be available');

  const directory = await page.goto(baseUrl + '/partners/', { waitUntil: 'networkidle', timeout: 60000 });
  assert.equal(directory?.status(), 200, 'Partner directory should return HTTP 200');
  await page.locator('#directory .card').first().waitFor({ state: 'visible', timeout: 20000 });
  assert.equal(await page.locator('#directory .card').count(), payload.partners.length, 'Directory cards should match API records');
  assert.ok(await page.getByText(/does not mean your personal application has been approved/i).count(), 'Directory must show approval disclaimer');

  const campaign = await page.goto(baseUrl + '/campaigns/systeme-io/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  assert.equal(campaign?.status(), 200, 'Campaign preview should return HTTP 200');
  assert.ok(await page.getByRole('link', { name: /Explore systeme\.io/i }).count(), 'Campaign should expose its affiliate CTA');

  assert.deepEqual(pageErrors, [], 'Browser should not report uncaught page errors');
  console.log('PASS: mobile homepage, partner API, rendered directory, disclaimers and campaign CTA');
} finally {
  await browser.close();
}

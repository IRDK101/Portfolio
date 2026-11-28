#!/usr/bin/env node
// Capture exhibit screenshots with Playwright.
// Usage: node scripts/capture.mjs <url> <slug> [--wait 1500] [--dark]
// Writes src/content/exhibits/<slug>/hero.png (1600×1000) and mobile.png (390×844 @2x).
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
const [url, slug] = args.filter((a) => !a.startsWith('--') && !/^\d+$/.test(a));
const waitIdx = args.indexOf('--wait');
const extraWait = waitIdx > -1 ? Number(args[waitIdx + 1]) : 1200;
const colorScheme = args.includes('--dark') ? 'dark' : 'light';

if (!url || !slug) {
  console.error('Usage: node scripts/capture.mjs <url> <slug> [--wait ms] [--dark]');
  process.exit(1);
}

const dir = join(process.cwd(), 'src/content/exhibits', slug);
mkdirSync(dir, { recursive: true });

const launchOpts = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {};
const browser = await chromium.launch(launchOpts);

async function shot(name, viewport, deviceScaleFactor, extra = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor, colorScheme, reducedMotion: 'reduce', ...extra });
  const page = await ctx.newPage();
  const res = await page.goto(url, { waitUntil: 'networkidle', timeout: 45_000 }).catch((e) => {
    console.warn(`  networkidle timed out, using what loaded: ${e.message.split('\n')[0]}`);
    return null;
  });
  if (res && !res.ok()) console.warn(`  ${url} answered ${res.status()}; the shot may show an error page.`);
  await page.waitForTimeout(extraWait);
  const finalUrl = page.url();
  if (/login|signin|auth/i.test(finalUrl)) {
    console.warn(`  Redirected to ${finalUrl}. Is the page public? (Claude artifacts must be shared publicly.)`);
  }
  const out = join(dir, name);
  await page.screenshot({ path: out });
  await ctx.close();
  console.log(`Wrote ${out}`);
}

try {
  await shot('hero.png', { width: 1600, height: 1000 }, 1);
  await shot('mobile.png', { width: 390, height: 844 }, 2, { isMobile: true, hasTouch: true });
} finally {
  await browser.close();
}

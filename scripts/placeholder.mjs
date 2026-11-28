#!/usr/bin/env node
// Generate a typographic placeholder plate for an exhibit that has no screenshot.
// Usage: node scripts/placeholder.mjs <slug> [--name hero.png] [--force]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { renderHeroPlate } from './lib/plates.mjs';

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const nameIdx = args.indexOf('--name');
const name = nameIdx > -1 ? args[nameIdx + 1] : 'hero.png';
const force = args.includes('--force');

if (!slug) {
  console.error('Usage: node scripts/placeholder.mjs <slug> [--name hero.png] [--force]');
  process.exit(1);
}

const dir = join(process.cwd(), 'src/content/exhibits', slug);
const md = join(dir, 'index.md');
if (!existsSync(md)) {
  console.error(`No exhibit at ${md}. Create index.md first.`);
  process.exit(1);
}
const out = join(dir, name);
if (existsSync(out) && !force) {
  console.error(`${out} already exists. Pass --force to replace it.`);
  process.exit(1);
}

const fm = readFileSync(md, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
const field = (k) => fm.match(new RegExp(`^${k}:\\s*['"]?(.+?)['"]?\\s*$`, 'm'))?.[1];
const title = field('title') ?? slug;
const tagline = field('tagline') ?? '';
const accent = field('accent');
const date = field('date');

const png = await renderHeroPlate({
  title,
  note: tagline,
  kicker: date ? `Plate I · ${date}` : 'Plate I',
  ...(accent && /^#[0-9a-f]{3,6}$/i.test(accent) ? { accent } : {}),
});
writeFileSync(out, png);
console.log(`Wrote ${out}`);

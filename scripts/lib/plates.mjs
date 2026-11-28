// Typographic "plates": hero placeholders and Open Graph cards, set in the
// gallery's own type on the wall color. Used by the OG endpoint at build time
// and by scripts/placeholder.mjs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const root = process.cwd();
const font = (pkg, file) => readFileSync(join(root, 'node_modules', pkg, 'files', file));

let fonts;
function loadFonts() {
  fonts ??= [
    { name: 'Newsreader', data: font('@fontsource/newsreader', 'newsreader-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'Newsreader', data: font('@fontsource/newsreader', 'newsreader-latin-400-italic.woff'), weight: 400, style: 'italic' },
    { name: 'Newsreader', data: font('@fontsource/newsreader', 'newsreader-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Instrument Sans', data: font('@fontsource/instrument-sans', 'instrument-sans-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Instrument Sans', data: font('@fontsource/instrument-sans', 'instrument-sans-latin-600-normal.woff'), weight: 600, style: 'normal' },
  ];
  return fonts;
}

const WALL = '#f6f3ee';
const INK = '#1f1d1a';
const MUTED = '#645f56';
const HAIRLINE = '#cfc7ba';
const HOUSE_ACCENT = '#8a3b2e';

const h = (type, style, children) => ({ type, props: { style, children } });

function label(text, extra = {}) {
  return h('div', { fontFamily: 'Instrument Sans', fontWeight: 600, fontSize: 18, letterSpacing: 3.2, textTransform: 'uppercase', color: MUTED, ...extra }, text);
}

function titleSize(title, w) {
  const n = title.length;
  const base = w >= 1500 ? 132 : 96;
  if (n <= 14) return base;
  if (n <= 24) return Math.round(base * 0.82);
  if (n <= 40) return Math.round(base * 0.66);
  return Math.round(base * 0.52);
}

async function toPng(tree, width, height) {
  const svg = await satori(tree, { width, height, fonts: loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();
}

/** A placeholder hero plate, 1600×1000 by default. */
export async function renderHeroPlate({ title, kicker = '', note = '', accent = HOUSE_ACCENT, width = 1600, height = 1000 }) {
  const tree = h(
    'div',
    { width, height, display: 'flex', background: WALL, padding: 72 },
    h(
      'div',
      { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: width - 144, height: height - 144, border: `1px solid ${HAIRLINE}`, padding: '84px 96px' },
      [
        h('div', { display: 'flex', alignItems: 'center' }, [
          h('div', { width: 56, height: 4, background: accent, marginRight: 22 }, ''),
          label(kicker || 'Plate I'),
        ]),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontFamily: 'Newsreader', fontWeight: 400, fontSize: titleSize(title, width), lineHeight: 1.02, letterSpacing: -2, color: INK, maxWidth: width - 360 }, title),
          note ? h('div', { fontFamily: 'Newsreader', fontStyle: 'italic', fontSize: 40, color: MUTED, marginTop: 30, maxWidth: width - 420, lineHeight: 1.3 }, note) : h('div', {}, ''),
        ]),
        h('div', { display: 'flex', justifyContent: 'space-between', borderTop: `1px solid ${HAIRLINE}`, paddingTop: 22 }, [
          label('Image forthcoming'),
          label('The Gallery'),
        ]),
      ],
    ),
  );
  return toPng(tree, width, height);
}

/** Open Graph card, 1200×630: title + placard on the wall color. */
export async function renderOgCard({ title, tagline = '', facts = [], site = 'The Gallery', accent = HOUSE_ACCENT }) {
  const width = 1200, height = 630;
  const size = title.length <= 18 ? 92 : title.length <= 32 ? 76 : 60;
  const tree = h(
    'div',
    { width, height, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: WALL, padding: '64px 72px' },
    [
      h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }, [label(site), label('Now on view')]),
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { fontFamily: 'Newsreader', fontWeight: 400, fontSize: size, lineHeight: 1.04, letterSpacing: -1.5, color: INK, maxWidth: 1000 }, title),
        tagline ? h('div', { fontFamily: 'Newsreader', fontStyle: 'italic', fontSize: 32, lineHeight: 1.3, color: MUTED, marginTop: 18, maxWidth: 960 }, tagline) : h('div', {}, ''),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', position: 'relative', borderTop: `1px solid ${INK}`, paddingTop: 20 }, [
        h('div', { position: 'absolute', top: -2, left: 0, width: 64, height: 4, background: accent }, ''),
        h('div', { display: 'flex', gap: 56 },
          facts.map(([k, v]) =>
            h('div', { display: 'flex', flexDirection: 'column' }, [
              label(k, { fontSize: 15, marginBottom: 6 }),
              h('div', { fontFamily: 'Instrument Sans', fontWeight: 500, fontSize: 22, color: INK }, v),
            ]),
          ),
        ),
      ]),
    ],
  );
  return toPng(tree, width, height);
}

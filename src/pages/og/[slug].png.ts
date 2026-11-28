import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgCard } from '../../../scripts/lib/plates.mjs';
import { getExhibits, formatDate, STATUS_LABEL } from '../../lib/exhibits';
import { site } from '../../site.config';

export const getStaticPaths: GetStaticPaths = async () => {
  const exhibits = await getExhibits();
  const years = exhibits.map((e) => e.data.date.slice(0, 4)).sort();
  return [
    {
      params: { slug: 'lobby' },
      props: {
        title: site.name,
        tagline: site.statement,
        facts: [
          ['Collection', `${exhibits.length} works`],
          ['Dates', years.length ? `${years[0]}–${years.at(-1)}` : '—'],
          ['Admission', 'Free'],
        ],
        accent: undefined,
      },
    },
    ...exhibits.map((e) => ({
      params: { slug: e.id },
      props: {
        title: e.data.title,
        tagline: e.data.tagline,
        facts: [
          ['Date', formatDate(e.data.date)],
          ['Medium', e.data.medium.slice(0, 3).join(', ')],
          ['Status', STATUS_LABEL[e.data.status]],
        ],
        accent: e.data.accent,
      },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgCard({ ...(props as any), site: `${site.name} · ${site.title}` });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

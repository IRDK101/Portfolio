import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getExhibits, toDate } from '../lib/exhibits';
import { site } from '../site.config';
import { href } from '../lib/paths';

export async function GET(context: APIContext) {
  const exhibits = (await getExhibits()).slice().sort((a, b) => (a.data.date < b.data.date ? 1 : -1));
  return rss({
    title: `${site.name} · ${site.title}`,
    description: site.description,
    site: context.site!,
    items: exhibits.map((e) => ({
      title: e.data.title,
      description: e.data.tagline,
      pubDate: toDate(e.data.date),
      link: href(`/exhibits/${e.id}`),
      categories: e.data.tags,
    })),
    customData: `<language>${site.locale}</language>`,
  });
}

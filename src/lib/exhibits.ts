import { getCollection, type CollectionEntry } from 'astro:content';

export type Exhibit = CollectionEntry<'exhibits'>;

/** Drafts show in `npm run dev`, or in a build with SHOW_DRAFTS=1. */
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

/** Exhibits with a manual `order` come first (ascending), then newest first. */
export function sortExhibits(a: Exhibit, b: Exhibit): number {
  const ao = a.data.order, bo = b.data.order;
  if (ao !== undefined || bo !== undefined) {
    if (ao === undefined) return 1;
    if (bo === undefined) return -1;
    if (ao !== bo) return ao - bo;
  }
  if (a.data.date !== b.data.date) return a.data.date < b.data.date ? 1 : -1;
  return a.data.title.localeCompare(b.data.title);
}

export async function getExhibits(): Promise<Exhibit[]> {
  const all = await getCollection('exhibits', ({ data }) => showDrafts || !data.draft);
  return all.sort(sortExhibits);
}

/** Exhibit.astro files that replace the standard display in a room. */
const custom = import.meta.glob<{ default: any }>('../content/exhibits/*/Exhibit.astro', { eager: true });

export function customDisplay(slug: string) {
  const key = Object.keys(custom).find((k) => k.split('/').at(-2) === slug);
  return key ? custom[key].default : undefined;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-11" → "November 2026" */
export function formatDate(ym: string, short = false): string {
  const [y, m] = ym.split('-').map(Number);
  const name = MONTHS[m - 1];
  return `${short ? name.slice(0, 3) : name} ${y}`;
}

export function toDate(ym: string): Date {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1));
}

export const STATUS_LABEL: Record<Exhibit['data']['status'], string> = {
  active: 'On view, still evolving',
  complete: 'Complete',
  archived: 'Archived',
  experiment: 'Experiment',
};

export const SOURCE_LABEL: Record<Exhibit['data']['source'], string> = {
  github: 'GitHub',
  artifact: 'Claude artifact',
  both: 'GitHub & artifact',
};

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yearMonth = z
  .union([z.string(), z.date()])
  .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 7) : v))
  .pipe(z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'date must be YYYY-MM, e.g. 2026-11'));

const exhibits = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/exhibits',
    // The folder name is the slug: src/content/exhibits/<slug>/index.md
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z
      .strictObject({
        title: z.string().min(1),
        tagline: z.string().min(1).max(160, 'keep the tagline to one line (160 chars max)'),
        date: yearMonth,
        status: z.enum(['active', 'complete', 'archived', 'experiment']),
        source: z.enum(['github', 'artifact', 'both']),
        medium: z.array(z.string()).min(1, 'list at least one medium'),
        tags: z.array(z.string()).default([]),
        repo: z.url().optional(),
        private: z.boolean().default(false),
        liveUrl: z.url().optional(),
        artifactUrl: z.url().optional(),
        /** Offer an "Enter the exhibit" button that opens the artifact in a modal iframe. */
        embed: z.boolean().default(false),
        hero: image(),
        heroAlt: z
          .string({ error: 'every hero image needs alt text: add heroAlt (describe what the image shows)' })
          .min(1, 'heroAlt is empty: describe what the hero image shows'),
        gallery: z
          .array(
            z.strictObject({
              src: image(),
              caption: z.string().min(1),
              /** Falls back to the caption when omitted. */
              alt: z.string().min(1).optional(),
            }),
          )
          .default([]),
        accent: z
          .string()
          .regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, 'accent must be a hex color like #8a3b2e')
          .optional(),
        layout: z.enum(['standard', 'wide', 'immersive']).default('standard'),
        featured: z.boolean().default(false),
        order: z.number().optional(),
        draft: z.boolean().default(false),
      })
      .superRefine((d, ctx) => {
        if (d.private && d.repo) {
          ctx.addIssue({ code: 'custom', path: ['repo'], message: 'private exhibits must not list a repo URL' });
        }
        if ((d.source === 'artifact' || d.source === 'both') && !d.artifactUrl) {
          ctx.addIssue({ code: 'custom', path: ['artifactUrl'], message: `source "${d.source}" needs an artifactUrl` });
        }
        if (d.embed && !d.artifactUrl) {
          ctx.addIssue({ code: 'custom', path: ['embed'], message: 'embed: true needs an artifactUrl' });
        }
      }),
});

export const collections = { exhibits };

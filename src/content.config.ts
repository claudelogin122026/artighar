import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const deities = ['Shiva', 'Krishna', 'Ram', 'Devi Maa', 'Hanuman', 'Ganesh', 'Sai Baba', 'Vishnu', 'Other'] as const;

const temples = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/temples' }),
  schema: z.object({
    name: z.string(),
    name_hi: z.string().optional(),
    city: z.string(),
    state: z.string(),
    deity: z.enum(deities),
    group: z.string().optional(),
    youtube_channel_id: z.string().optional(),
    youtube_video_id: z.string().optional(),
    stream_permission: z.boolean().default(false),
    official_live_url: z.string().url().optional(),
    about_hi: z.string().optional(),
    aartis: z.array(z.object({
      name: z.string(),
      time: z.string().regex(/^\d{2}:\d{2}$/, 'Use 24-hour HH:MM'),
    })).default([]),
    festivals: z.array(z.string()).default([]),
    opening_hours: z.string().optional(),
    how_to_reach: z.string().optional(),
    cover: z.string().optional(),
    cover_credit: z.string().optional(),
    cover_source: z.string().optional(),
    legend: z.string().optional(),
    legend_hi: z.string().optional(),
    scriptures: z.array(z.string()).default([]),
    significance: z.string().optional(),
    celebrations: z.array(z.object({ name: z.string(), when: z.string().optional(), text: z.string() })).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    keywords: z.array(z.string()).default([]),
    story: z.string().optional(),
    offer_pujas: z.boolean().default(false),
    featured: z.boolean().default(false),
    published: z.boolean().default(true),
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    title_hi: z.string().optional(),
    summary: z.string(),
    summary_hi: z.string().optional(),
    body_hi: z.string().optional(),
    type: z.enum(['Temple story', 'Vrat katha', 'Festival story', 'Deity story']),
    deity: z.enum(deities).optional(),
    temple: z.string().optional(),
    source: z.string().optional(),
    cover: z.string().optional(),
    cover_credit: z.string().optional(),
    cover_source: z.string().optional(),
    published: z.boolean().default(true),
    date: z.coerce.date().optional(),
    tellings_intro: z.string().optional(),
    versions: z.array(z.object({
      id: z.string(),
      source: z.string(),
      kind: z.enum(['Purana', 'Itihasa', 'Later Ramayana', 'Folk', 'Regional', 'Jain', 'Buddhist', 'Other']),
      where: z.string().optional(),
      title: z.string(),
      title_hi: z.string().optional(),
      gist_hi: z.string().optional(),
      body: z.string(),
      body_hi: z.string().optional(),
      differs: z.string(),
      differs_hi: z.string().optional(),
    })).default([]),
    compare: z.array(z.object({ aspect: z.string(), aspect_hi: z.string().optional(), cells: z.array(z.string()) })).default([]),
    sources_note: z.string().optional(),
  }),
});

const pujas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pujas' }),
  schema: z.object({
    title: z.string(),
    temple: z.string(),
    price: z.string(),
    summary: z.string(),
    published: z.boolean().default(true),
  }),
});


const vidhi = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/vidhi' }),
  schema: z.object({
    order: z.number().default(99),
    title: z.string(), title_hi: z.string(), short: z.string(), short_hi: z.string(),
    group: z.enum(['festival', 'daily', 'weekly', 'vrat', 'occasion']).default('festival'),
    event: z.string().optional(), event_type: z.string().optional(), event_match: z.string().optional(),
    deity: z.string(), story: z.string().optional(),
    summary: z.string(), summary_hi: z.string(), when: z.string(), when_hi: z.string(),
    samagri: z.array(z.object({ en: z.string(), hi: z.string() })),
    steps: z.array(z.object({ t: z.string(), t_hi: z.string(), d: z.string(), d_hi: z.string() })),
    mantras: z.array(z.object({ dev: z.string(), roman: z.string(), meaning: z.string(), meaning_hi: z.string() })).default([]),
    aarti: z.array(z.string()).default([]),
    note: z.string().optional(), note_hi: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string(), q_hi: z.string(), a_hi: z.string() })).default([]),
    published: z.boolean().default(true),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string().optional() }),
});

const lyrics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lyrics' }),
  schema: z.object({
    title: z.string(),
    title_hi: z.string(),
    deity: z.enum(deities),
    summary: z.string(),
    summary_hi: z.string().optional(),
    author: z.string().optional(),
    body_hi: z.string(),
    state: z.string().default('All India'),
    language: z.string().default('Hindi'),
    temple: z.string().optional(),
    kind: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = { temples, stories, pujas, pages, lyrics, vidhi };

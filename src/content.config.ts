import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const procedures = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/procedures' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['face', 'breast', 'body', 'genital']),
    summary: z.string(),
    image: z.string().optional(),
    order: z.number().default(100),
  }),
});
const faqs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    category: z.enum([
      'top-questions',
      'general',
      'cost-financing',
      'preparing',
      'booking',
      'consultation',
      'access-transport',
      'surgery',
      'recovery',
    ]),
    order: z.number().default(100),
  }),
});
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Dr Mark Kohout'),
    image: z.string().optional(),
    summary: z.string(),
  }),
});
const prices = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/prices' }),
  schema: z.object({
    order: z.number().default(100),
    category: z.enum(['breast', 'body', 'face', 'skin', 'genital']),
    shortLabel: z.string(),
    title: z.string(),
    metaDescription: z.string(),
    lead: z.string(),
    intro: z.string(),
    medicareNote: z.string(),
    medicareProcedureSlugs: z.array(z.string()).default([]),
    priceItems: z
      .array(
        z.object({
          title: z.string(),
          price: z.string(),
          surgeonFee: z.string().optional(),
          asstExtrasFee: z.string().optional(),
          anaesthetistFee: z.string().optional(),
          description: z.string(),
          procedureSlug: z.string().optional(),
          showGuide: z.boolean().optional(),
          medicareNote: z.boolean().optional(),
        })
      )
      .optional(),
    categoryTermsTitle: z.string().optional(),
    categoryTerms: z.array(z.string()).optional(),
  }),
});
const shop = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/shop' }),
  schema: z.object({
    order: z.number().default(100),
    name: z.string(),
    category: z.enum([
      'Post-Op Garments',
      'Scar Care',
      'Clinical Skincare',
      'Recovery Kits',
      'Books',
    ]),
    price: z.number(),
    compareAtPrice: z.number().optional(),
    badge: z.string().optional(),
    image: z.string().optional(),
    shortDescription: z.string(),
    description: z.string(),
    details: z.array(z.string()).default([]),
    variants: z.array(z.string()).optional(),
    variantLabel: z.string().optional(),
    visual: z
      .enum([
        'serum',
        'sheets',
        'bra',
        'binder',
        'bodysuit',
        'cleanser',
        'spf',
        'balm',
        'kit',
        'book',
        'book-teal',
      ])
      .default('serum'),
    sku: z.string(),
  }),
});
export const collections = { procedures, faqs, blog, prices, shop };

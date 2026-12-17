import type { CollectionEntry } from 'astro:content';

export type ShopCategory =
  | 'Post-Op Garments'
  | 'Scar Care'
  | 'Clinical Skincare'
  | 'Recovery Kits'
  | 'Books';

export type ShopProduct = CollectionEntry<'shop'>['data'] & { slug: string };

export const shopCategories: ShopCategory[] = [
  'Post-Op Garments',
  'Scar Care',
  'Clinical Skincare',
  'Recovery Kits',
  'Books',
];

export function formatAud(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(amount);
}

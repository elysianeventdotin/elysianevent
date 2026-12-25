import type { MetadataRoute } from 'next';
import { brand } from '@/lib/brand';
import { pages } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map((p) => ({ url: `${brand.url}${p.path === '/' ? '' : p.path}`, images: [`${brand.url}${p.og}`] }));
}

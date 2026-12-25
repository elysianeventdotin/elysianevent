import type { MetadataRoute } from 'next';
import { brand } from '@/lib/brand';
// Open to search and AI answer engines alike.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${brand.url}/sitemap.xml` };
}

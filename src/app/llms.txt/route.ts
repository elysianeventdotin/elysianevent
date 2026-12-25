import { brand } from '@/lib/brand';
import { pages } from '@/lib/seo';
import { services } from '@/lib/services';
import { menu, counters } from '@/lib/menu';
import { homeFaq, menuFaq } from '@/lib/faq';
export const dynamic = 'force-static';
/** Plain-text summary for AI assistants, built from the same data as the pages. */
export function GET() {
  const body = [
    `# ${brand.full}`, `> ${pages.home.description}`,
    `- Based in: ${brand.locality}, ${brand.region}, India\n- Serves: ${brand.region}\n- Founded: ${brand.est}\n- Email: ${brand.email}\n${brand.contacts.map((c) => `- ${c.name}: ${c.phone} (call or WhatsApp)`).join('\n')}`,
    `## Pages\n${Object.values(pages).map((p) => `- [${p.name}](${brand.url}${p.path}): ${p.description}`).join('\n')}`,
    `## Services\n${services.map((s) => `- ${s.name}: ${s.text}`).join('\n')}`,
    `## Food menu\n${[...menu, ...counters].map((c) => `- ${c.name}: ${c.items.join(', ')}`).join('\n')}`,
    `## Questions\n${[...homeFaq, ...menuFaq].map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}`,
  ].join('\n\n');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

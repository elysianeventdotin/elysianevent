import type { Metadata } from 'next';
import { brand, socials } from './brand';
import { services, slug } from './services';
import type { MenuCategory } from './menu';

type Page = { path: string; name: string; title: string; description: string; og: string; ogAlt: string };
/** One entry per page: search title, description and share banner (public/og, 1200x630). */
export const pages = {
  home: { path: '/', name: 'Home', title: 'Event Management & Catering in Malappuram, Kerala | Elysian', description: 'Elysian plans and caters weddings, engagements, birthdays and corporate events in Kerala, with food, decoration, stage, lighting, sound and photography.', og: '/og/home.jpg', ogAlt: 'Elysian: event catering made simple, with a wedding mandap drawn in gold light' },
  services: { path: '/services', name: 'Services', title: 'Wedding Decoration & Event Services, Kerala | Elysian', description: 'Ten event services from one Malappuram team: decoration, stage, lighting, sound, catering and photography for weddings, engagements, birthdays and more.', og: '/og/services.jpg', ogAlt: 'Elysian event services: everything your day needs, together' },
  story: { path: '/our-story', name: 'Our Story', title: 'Our Story: An Event Team from Malappuram, Kerala | Elysian', description: 'Elysian began in Kerala in 2025 to bring catering, decoration, stage, lighting, sound and photography under one caring team. See how we work, step by step.', og: '/og/our-story.jpg', ogAlt: 'Elysian, our story: born from a love of gathering' },
  menu: { path: '/brochure', name: 'Food Menu', title: 'Kerala Catering Menu: Biriyani, Mandhi & More | Elysian', description: 'See the full Elysian catering menu: Malabar biriyani, mandhi, pathiri, curries, seafood and pickles, plus live counters, desserts, juices and Samaavar tea.', og: '/og/menu.jpg', ogAlt: 'The Elysian food menu: a feast of Malabar flavours' },
  contact: { path: '/contact', name: 'Contact', title: 'Book Event Management & Catering in Malappuram | Elysian', description: 'Reserve your date with Elysian. Call or WhatsApp Al Sabith on +91 8075716326 or Kunhava on +91 9747946187, or send your event details online.', og: '/og/contact.jpg', ogAlt: 'Contact Elysian: let us begin with your story' },
} satisfies Record<string, Page>;

export function pageMeta({ path, title, description, og, ogAlt }: Page): Metadata {
  const image = { url: og, width: 1200, height: 630, alt: ogAlt, type: 'image/jpeg' };
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_IN', siteName: brand.full, url: path, title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: og, alt: ogAlt }] },
  };
}

const abs = (p: string) => `${brand.url}${p}`;
const org = { '@id': `${brand.url}/#business` };
export const businessLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness', ...org, name: brand.full, alternateName: brand.name, url: brand.url,
      description: pages.home.description, foundingDate: String(brand.est),
      logo: abs('/icons/icon-512.png'), image: abs(pages.home.og), telephone: brand.contacts[0].tel, email: brand.email,
      sameAs: socials.filter((s) => s.name !== 'WhatsApp').map((s) => s.url), // a chat link is not a profile
      address: { '@type': 'PostalAddress', addressLocality: brand.locality, addressRegion: brand.region, addressCountry: 'IN' },
      areaServed: { '@type': 'State', name: brand.region },
      contactPoint: brand.contacts.map((c) => ({ '@type': 'ContactPoint', name: c.name, telephone: c.tel, url: c.wa, contactType: 'reservations', areaServed: 'IN' })),
      makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@id': `${brand.url}/services#${slug(s.name)}` } })),
    },
    { '@type': 'WebSite', '@id': `${brand.url}/#website`, url: brand.url, name: brand.full, inLanguage: 'en-IN', publisher: org },
  ],
};
export const crumbsLd = (p: Page) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [pages.home, p].map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: abs(x.path) })),
});
export const servicesLd = {
  '@context': 'https://schema.org',
  '@graph': services.map((s) => ({ '@type': 'Service', '@id': `${brand.url}/services#${slug(s.name)}`, name: s.name, serviceType: s.name, description: s.text, image: abs(s.img), url: `${brand.url}/services#${slug(s.name)}`, provider: org, areaServed: { '@type': 'State', name: brand.region } })),
};
export const menuLd = (cats: MenuCategory[]) => ({
  '@context': 'https://schema.org', '@type': 'Menu', '@id': `${brand.url}/brochure#menu`, name: 'Elysian catering menu', url: abs('/brochure'), inLanguage: 'en-IN', provider: org,
  hasMenuSection: cats.map((c) => ({ '@type': 'MenuSection', name: c.name, hasMenuItem: c.items.map((name) => ({ '@type': 'MenuItem', name })) })),
});

import { brand } from './brand';
import { menu, counters } from './menu';
import { serviceNames } from './brand';
export type Faq = { q: string; a: string };
const list = (a: string[]) => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const items = (name: string) => [...menu, ...counters].find((c) => c.name === name)!.items;
const [one, two] = brand.contacts;
/** Every answer opens with the direct answer and uses only facts published on this site. */
export const homeFaq: Faq[] = [
  { q: 'What does Elysian Event Management do?', a: `Elysian Event Management plans and caters events in Kerala. One team handles ${list(serviceNames.slice(0, 6).map((s) => s.toLowerCase()))} for weddings, engagements, birthdays and corporate events.` },
  { q: 'Where is Elysian based, and where do you work?', a: `Elysian is based in ${brand.locality}, ${brand.region}, and serves weddings, engagements, birthdays and corporate events across Kerala.` },
  { q: 'How do I book Elysian for an event?', a: `Call or WhatsApp ${one.name} on ${one.phone} or ${two.name} on ${two.phone}, or send the enquiry form on the contact page. Share your event type, date and approximate guest count to get started.` },
  { q: 'How does planning an event with Elysian work?', a: 'Planning follows four steps: consult, design, prepare and celebrate. We listen to your plans, tastes and budget, then bring the menu, flowers, stage, light and sound together in one plan you can see and shape before anything is booked.' },
  { q: 'What kind of food does Elysian serve?', a: `Elysian serves Malabar food, with ${menu.reduce((n, c) => n + c.items.length, 0)} dishes on the main menu. It covers biriyani, mandhi, breads such as pathiri and porotta, curries, seafood, salads and pickles, alongside live counters and desserts.` },
];
export const menuFaq: Faq[] = [
  { q: 'Which biriyanis are on the Elysian catering menu?', a: `The menu has ${items('Biriyani').length} biriyanis: ${list(items('Biriyani'))}. Hyderabadi Biriyani, Surbiyan, Kabiri and Mandhi are also available.` },
  { q: 'Do you offer live food counters?', a: `Yes. Live counters include ${list(items('Live Food Counters'))}. There are also ice cream, fresh juice and Samaavar tea counters.` },
  { q: 'Are there vegetarian dishes?', a: 'Yes. Vegetarian choices include Veg Kurma, Paneer Curry, Ghee Rice, breads such as Pathiri, Palappam and Porotta, and a range of salads and pickles. Tell us your needs when you enquire so we can plan the menu with you.' },
  { q: 'Can I download the menu?', a: 'Yes. The Elysian brochure is available as a free PDF from this page.' },
];
export const faqLd = (f: Faq[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export const brand = {
  name: 'Elysian', full: 'Elysian Event Management', est: 2025, site: 'www.elysianevent.in', url: 'https://www.elysianevent.in', email: 'elysianevents.in@gmail.com',
  locality: 'Malappuram', region: 'Kerala',
  contacts: [
    { name: 'Al Sabith', phone: '+91 8075716326', tel: '+918075716326', wa: 'https://wa.me/918075716326' },
    { name: 'Kunhava', phone: '+91 9747946187', tel: '+919747946187', wa: 'https://wa.me/919747946187' },
  ],
};
/** Paste each full profile URL. Profiles left empty are hidden from the footer and search data. */
const profiles = [
  { name: 'Instagram', url: 'https://www.instagram.com/elysianevent.in' },
  { name: 'Facebook', url: '' },
  { name: 'YouTube', url: '' },
  { name: 'X', url: '' },
  { name: 'WhatsApp', url: brand.contacts[0].wa },
] as const;
export const socials = profiles.filter((p) => p.url !== ('' as string));
export const serviceNames = ['Decoration','Stage','Lighting','Sound','Catering','Photography','Wedding','Engagement','Birthday','Corporate Events'];

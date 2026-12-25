import { FlowerLotus, MaskHappy, Lightbulb, SpeakerHifi, CookingPot, Camera, HeartStraight, Diamond, Cake, Buildings, ForkKnife, Champagne } from '@phosphor-icons/react/dist/ssr';
export const services = [
  { name: 'Decoration', img: '/img/svc-decoration.webp', Icon: FlowerLotus, text: 'Fresh blooms, draped fabric and greenery arranged to feel gathered from a garden, never overdone.' },
  { name: 'Stage', img: '/img/svc-stage.webp', Icon: MaskHappy, text: 'Mandaps and stages built around your ceremony, framed so every guest can see the moment that matters.' },
  { name: 'Lighting', img: '/img/svc-lighting.webp', Icon: Lightbulb, text: 'Warm string lights, soft uplighting and candle glow that carry an afternoon gently into evening.' },
  { name: 'Sound', img: '/img/svc-sound.webp', Icon: SpeakerHifi, text: 'Clear, balanced sound for vows, speeches and music, set up quietly and run without fuss.' },
  { name: 'Catering', img: '/img/svc-catering.webp', Icon: CookingPot, text: 'Seasonal ingredients, slow-cooked favourites and polished copper service that keeps every dish at its best.' },
  { name: 'Photography', img: '/img/svc-photography.webp', Icon: Camera, text: 'Candid, natural photographs of the laughter, glances and small details you will want to keep.' },
  { name: 'Wedding', img: '/img/svc-wedding.webp', Icon: HeartStraight, text: 'From the first consultation to the last guest leaving, one team caring for the whole day.' },
  { name: 'Engagement', img: '/img/svc-engagement.webp', Icon: Diamond, text: 'Intimate, elegant settings for the promise that begins everything, sized to your circle.' },
  { name: 'Birthday', img: '/img/svc-birthday.webp', Icon: Cake, text: 'Joyful tables, playful décor and food everyone reaches back for, for every age.' },
  { name: 'Corporate Events', img: '/img/svc-corporate.webp', Icon: Buildings, text: 'Polished, punctual hospitality for launches, meetings and celebrations with your team.' },
];
export const catering = [
  { name: 'Birthday Parties', img: '/img/cat-birthday.webp', Icon: Cake, text: 'Colourful spreads, sweet tables and comforting favourites for a crowd of every age.' },
  { name: 'Private Dining', img: '/img/cat-private.webp', Icon: ForkKnife, text: 'Plated or family-style meals for a small table, served with quiet, attentive care.' },
  { name: 'Corporate Events', img: '/img/cat-corporate.webp', Icon: Buildings, text: 'Buffets and working lunches that arrive on time and look as good as they taste.' },
  { name: 'Wedding Catering', img: '/img/cat-wedding.webp', Icon: Champagne, text: 'Grand copper buffets and generous feasts, warm from the first serving to the last.' },
];
export const slug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');

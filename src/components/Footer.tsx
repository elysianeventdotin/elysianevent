import Link from 'next/link';
import { Logo } from './Logo';
import { brand } from '@/lib/brand';
export default function Footer() {
  return (
    <footer className="bg-forest-ink text-ivory/75">
      <div className="wrap grid gap-14 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <Logo variant="white" className="h-28" />
          <p className="mt-8 max-w-sm leading-relaxed">Food, flowers and gentle hospitality for the days you will remember. We make your dream day beautiful, with the best service at a fair cost.</p>
          <p className="mt-6 font-script text-4xl text-gold-light">You enjoy the Moments.</p>
        </div>
        <nav className="md:col-span-3" aria-label="Footer">
          <ul className="space-y-2">{[['/', 'Home'], ['/our-story', 'Our Story'], ['/services', 'Services'], ['/brochure', 'Food Menu'], ['/contact', 'Contact']].map(([h, l]) => <li key={h}><Link href={h} className="font-display text-2xl text-ivory transition duration-500 hover:text-gold-light">{l}</Link></li>)}</ul>
        </nav>
        <div className="space-y-7 md:col-span-4">
          {brand.contacts.map((c) => (
            <div key={c.tel}>
              <p className="label text-gold">{c.name}</p>
              <a href={`tel:${c.tel}`} className="mt-1 block font-display text-3xl font-light text-ivory transition duration-500 hover:text-gold-light">{c.phone}</a>
              <a href={c.wa} target="_blank" rel="noopener" aria-label={`WhatsApp ${c.name}`} className="link mt-2 text-sm">WhatsApp</a>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap"><div className="flex flex-wrap justify-between gap-3 border-t border-ivory/15 py-7 pr-16 text-sm text-ivory/60">
        <p>© {new Date().getFullYear()} {brand.full}</p><p>Malappuram, Kerala. Established {brand.est}</p>
      </div></div>
    </footer>
  );
}

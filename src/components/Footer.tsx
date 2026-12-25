import Link from 'next/link';
import { FacebookLogo, InstagramLogo, WhatsappLogo, XLogo, YoutubeLogo } from '@phosphor-icons/react/dist/ssr';
import { Logo } from './Logo';
import { brand, socials } from '@/lib/brand';
const icons = { Instagram: InstagramLogo, Facebook: FacebookLogo, YouTube: YoutubeLogo, X: XLogo, WhatsApp: WhatsappLogo };
export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-forest-ink text-ivory/75">
      <div className="wrap grid gap-14 py-20 max-md:text-center md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <Logo variant="white" className="h-28" />
          <p className="mt-8 max-w-sm leading-relaxed max-md:mx-auto">Food, flowers and gentle hospitality for the days you will remember. We make your dream day beautiful, with the best service at a fair cost.</p>
          <p className="d3 mt-8 text-gold-light">You enjoy the moments.</p>
          {socials.length > 0 && (
            <ul className="mt-8 flex gap-3 max-md:justify-center" aria-label="Social media">
              {socials.map(({ name, url }) => {
                const Icon = icons[name];
                return (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener" aria-label={`Elysian on ${name}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition duration-500 hover:border-gold-light hover:text-gold-light"><Icon weight="light" size={22} /></a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <nav className="md:col-span-3" aria-label="Footer">
          <ul className="space-y-2">{[['/', 'Home'], ['/our-story', 'Our Story'], ['/services', 'Services'], ['/brochure', 'Food Menu'], ['/contact', 'Contact']].map(([h, l]) => <li key={h}><Link href={h} className="text-lg font-light text-ivory transition duration-500 hover:text-gold-light">{l}</Link></li>)}</ul>
        </nav>
        <div className="space-y-7 md:col-span-4">
          {brand.contacts.map((c) => (
            <div key={c.tel}>
              <p className="label text-gold">{c.name}</p>
              <a href={`tel:${c.tel}`} className="mt-1 block text-2xl font-extralight tracking-tight text-ivory transition duration-500 hover:text-gold-light">{c.phone}</a>
              <a href={c.wa} target="_blank" rel="noopener" aria-label={`WhatsApp ${c.name}`} className="link mt-2 text-sm">WhatsApp</a>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap"><div className="flex flex-wrap justify-between gap-3 border-t border-ivory/15 py-7 text-sm text-ivory/60 max-md:flex-col max-md:items-center max-md:pb-24 max-md:text-center md:pr-16">
        <p>© {new Date().getFullYear()} {brand.full}</p>
        <p>Malappuram, Kerala. Established {brand.est}</p>
        <p>Powered by <a href="https://www.gooseroot.com" target="_blank" rel="noopener" className="text-ivory transition duration-500 hover:text-gold-light">Gooseroot Technologies</a></p>
      </div></div>
    </footer>
  );
}

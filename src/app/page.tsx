import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { Reveal, Rise3D, SplitText, Photo, Statement } from '@/components/Motion';
import HomeHero from '@/components/HomeHero';
import ServiceIndex from '@/components/ServiceIndex';
import CateringPanels from '@/components/CateringPanels';
import Gallery from '@/components/Gallery';
import Composer from '@/components/Composer';
import { services, catering, slug } from '@/lib/services';
import { menu } from '@/lib/menu';
import { pageMeta, pages } from '@/lib/seo';
import Faq from '@/components/Faq';
import { homeFaq } from '@/lib/faq';
export const metadata = pageMeta(pages.home);

const dishes = menu.reduce((n, c) => n + c.items.length, 0);

export default function Home() {
  return (<>
    <HomeHero />

    <section className="section overflow-hidden">
      <div className="wrap">
        <Statement className="d2 max-w-[17ch] text-ivory !leading-[1.04] md:max-w-[20ch]" text="Food that tastes of the season, gatherings that feel like home." />
        <div className="mt-20 grid gap-12 md:mt-32 lg:grid-cols-12 lg:gap-8">
          <Photo src="/img/g-table.webp" alt="Table dressed with white blooms, taper candles and crystal glassware" className="aspect-[4/5] lg:col-span-6" />
          <div className="flex flex-col justify-between gap-16 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="lede text-ivory/75">We are a young Kerala team who believe the best celebrations are unhurried. Fresh produce, fragrant spices and recipes cooked with patience, served in gardens, halls and courtyards dressed with real flowers and soft light. You enjoy the moments; we take care of everything around them.</p>
              <Link href="/our-story" className="link mt-8 text-ivory">Read our story <ArrowRight weight="light" size={16} /></Link>
            </Reveal>
            <Photo src="/img/garden-buffet.webp" alt="Copper chafing dishes on a garden buffet under string lights" className="aspect-[5/4] w-4/5 max-w-[26rem] self-end" sizes="416px" />
          </div>
        </div>
      </div>
    </section>

    <section className="section text-ivory">
      <div className="wrap">
        <h2 className="d2 mb-16 md:mb-24"><SplitText text="Ten ways we care for" em="your celebration" /></h2>
        <ServiceIndex items={services.map(({ name, text, img }) => ({ name, text, img, id: slug(name) }))} />
      </div>
    </section>

    <section className="section text-ivory">
      <div className="wrap">
        <h2 className="d2 mb-14 md:mb-20"><SplitText text="Catering for" em="every kind of table" /></h2>
        <Rise3D><CateringPanels items={catering.map(({ name, text, img }) => ({ name, text, img }))} /></Rise3D>
      </div>
      <div className="wrap mt-28 grid items-center gap-14 md:mt-44 lg:grid-cols-12">
        <Photo src="/img/g-thali.webp" alt="Thali with appam, papadum and curries" className="aspect-[4/5] lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="d2"><SplitText text="A table from" em="Malabar" /></h2>
          <Reveal><p className="lede mt-7 max-w-lg text-ivory/75">{dishes} dishes on our menu, from slow-cooked biriyanis and mandhi to banana-leaf pollichathu, breads and house pickles.</p></Reveal>
          <Reveal>
            <ul className="mt-10 border-t border-ivory/20">
              {menu.filter((c) => ['Biriyani', 'Mandhi', 'Breads', 'Special Side Items', 'Curry', 'Salad & Pickle'].includes(c.name)).map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-6 border-b border-ivory/20 py-3.5"><span className="text-lg font-light">{c.name}</span><span className="text-sm tabular-nums text-gold-light">{c.items.length} dishes</span></li>
              ))}
            </ul>
            <Link href="/brochure" className="btn mt-10">See the full menu <ArrowRight weight="light" size={18} /></Link>
          </Reveal>
        </div>
      </div>
    </section>

    <Gallery />
    <Composer />
    <Faq items={homeFaq} title="Questions," em="answered simply" />
  </>);
}

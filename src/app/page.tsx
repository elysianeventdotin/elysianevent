import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { Reveal, SplitText, Photo, Statement, HeroDrift } from '@/components/Motion';
import HeroTitle from '@/components/HeroTitle';
import ServiceIndex from '@/components/ServiceIndex';
import CateringPanels from '@/components/CateringPanels';
import Gallery from '@/components/Gallery';
import CTA from '@/components/CTA';
import { services, catering, slug } from '@/lib/services';
import { menu } from '@/lib/menu';
import { brand } from '@/lib/brand';

const dishes = menu.reduce((n, c) => n + c.items.length, 0);

export default function Home() {
  return (<>
    {/* The mandap stands on the photograph's own axis; the title takes the sky above it. */}
    <section className="relative flex min-h-[max(100svh,44rem)] flex-col overflow-hidden bg-forest-ink text-ivory">
      <HeroDrift className="absolute inset-x-0 bottom-0 top-[24%]">
        <div className="absolute inset-0 [mask-image:linear-gradient(transparent_4%,rgba(0,0,0,.3)_26%,#000_52%)]">
          <Image src="/img/hero-mandap.webp" alt="Golden wedding mandap at the end of a flower-lined aisle" fill priority quality={90} sizes="100vw" className="settle object-cover object-top [filter:sepia(.28)_saturate(1.25)_brightness(.95)_contrast(1.08)]" />
        </div>
      </HeroDrift>
      <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-forest-ink via-forest-ink/75 md:h-[42%] md:via-forest-ink/55 to-transparent" />
      <div className="wrap relative flex flex-1 flex-col justify-between pb-10 pt-36 md:pb-14 md:pt-32">
        <HeroTitle lines={['Event Catering']} em="made simple" className="text-center" />
        <div className="fade-up grid items-end gap-7 lg:grid-cols-[1fr_auto]" style={{ animationDelay: '1s' }}>
          <p className="lede max-w-md text-ivory/90">Delicious food and seamless catering for your most special moments, with real flowers, warm light and the people you love.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:pr-20">
            <Link href="/contact" className="btn">Reserve your date <ArrowRight weight="light" size={18} /></Link>
            <a href={`tel:${brand.contacts[0].tel}`} className="link">{brand.contacts[0].phone}</a>
          </div>
        </div>
      </div>
    </section>

    <section className="section overflow-hidden bg-ivory">
      <div className="wrap">
        <Statement className="d2 max-w-[17ch] text-forest !leading-[1.04] md:max-w-[20ch]" text="Food that tastes of the season, gatherings that feel like home." />
        <div className="mt-20 grid gap-12 md:mt-32 lg:grid-cols-12 lg:gap-8">
          <Photo src="/img/g-table.webp" alt="Table dressed with white blooms, taper candles and crystal glassware" className="aspect-[4/5] lg:col-span-6" />
          <div className="flex flex-col justify-between gap-16 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="lede text-forest-ink/80">We are a young Kerala team who believe the best celebrations are unhurried. Fresh produce, fragrant spices and recipes cooked with patience, served in gardens, halls and courtyards dressed with real flowers and soft light. You enjoy the moments; we take care of everything around them.</p>
              <Link href="/our-story" className="link mt-8 text-forest">Read our story <ArrowRight weight="light" size={16} /></Link>
            </Reveal>
            <Photo src="/img/garden-buffet.webp" alt="Copper chafing dishes on a garden buffet under string lights" className="aspect-[5/4] w-4/5 max-w-[26rem] self-end" sizes="416px" />
          </div>
        </div>
      </div>
    </section>

    <section className="section bg-cream text-forest">
      <div className="wrap">
        <h2 className="d2 mb-16 md:mb-24"><SplitText text="Every detail," em="one gentle hand" /></h2>
        <ServiceIndex items={services.map(({ name, text, img }) => ({ name, text, img, id: slug(name) }))} />
      </div>
    </section>

    <section className="section bg-forest-ink text-ivory">
      <div className="wrap">
        <h2 className="d2 mb-14 md:mb-20"><SplitText text="Delicious food," em="beautifully served" /></h2>
        <Reveal><CateringPanels items={catering.map(({ name, text, img }) => ({ name, text, img }))} /></Reveal>
      </div>
      <div className="wrap mt-28 grid items-center gap-14 md:mt-44 lg:grid-cols-12">
        <Photo src="/img/g-thali.webp" alt="Thali with appam, papadum and curries" className="aspect-[4/5] lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="d2"><SplitText text="A table from" em="Malabar" /></h2>
          <Reveal><p className="lede mt-7 max-w-lg text-ivory/75">{dishes} dishes on our menu, from slow-cooked biriyanis and mandhi to banana-leaf pollichathu, breads and house pickles.</p></Reveal>
          <Reveal>
            <ul className="mt-10 border-t border-ivory/20">
              {menu.filter((c) => ['Biriyani', 'Mandhi', 'Breads', 'Special Side Items', 'Curry', 'Salad & Pickle'].includes(c.name)).map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-6 border-b border-ivory/20 py-3.5"><span className="font-display text-2xl">{c.name}</span><span className="text-sm tabular-nums text-gold-light">{c.items.length} dishes</span></li>
              ))}
            </ul>
            <Link href="/brochure" className="btn mt-10">See the full menu <ArrowRight weight="light" size={18} /></Link>
          </Reveal>
        </div>
      </div>
    </section>

    <Gallery />
    <CTA />
  </>);
}

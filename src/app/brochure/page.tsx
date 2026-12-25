import Link from 'next/link';
import { ArrowRight, DownloadSimple } from '@phosphor-icons/react/dist/ssr';
import PageHero from '@/components/PageHero';
import { Reveal, SplitText, Photo } from '@/components/Motion';
import CTA from '@/components/CTA';
import { menu, counters, menuTagline, countersTagline, type MenuCategory } from '@/lib/menu';
import { slug } from '@/lib/services';
import { brand } from '@/lib/brand';
import { pageMeta, pages, crumbsLd, menuLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import { menuFaq } from '@/lib/faq';
export const metadata = pageMeta(pages.menu);

/** Printed-menu setting: contents on the left, courses on the right. */
function Card({ title, em, cats, note, label }: { title: string; em: string; cats: MenuCategory[]; note: string; label: string }) {
  return (
    <div className="wrap">
      <h2 className="d2 text-center"><SplitText text={title} em={em} /></h2>
      <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-8">
        <nav aria-label={label} className="min-w-0 lg:col-span-3">
          <ul className="no-bar -mx-5 flex gap-6 overflow-x-auto px-5 lg:sticky lg:top-32 lg:mx-0 lg:block lg:space-y-1 lg:px-0">
            {cats.map((c) => <li key={c.name} className="shrink-0"><a href={`#${slug(c.name)}`} className="block py-1.5 text-[.95rem] text-ivory/70 transition duration-500 hover:text-gold-light">{c.name}</a></li>)}
          </ul>
        </nav>
        <div className="border-t border-ivory/20 lg:col-span-9">
          {cats.map((c) => (
            <section key={c.name} id={slug(c.name)} className="scroll-mt-28 border-b border-ivory/20 py-10 md:py-14">
              <Reveal className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-10">
                <h3 className="d3 text-gold-light">{c.name}</h3>
                <ul className="columns-2 gap-6 sm:gap-10">{c.items.map((i) => <li key={i} className="break-inside-avoid py-1.5 text-[.98rem] font-light leading-snug sm:text-[1.08rem]">{i}</li>)}</ul>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
      <Reveal><p className="mx-auto mt-20 max-w-3xl text-balance text-center text-xl font-extralight leading-relaxed text-ivory/85 md:text-2xl">{note}</p></Reveal>
    </div>
  );
}

export default function Brochure() {
  return (<>
    <JsonLd data={crumbsLd(pages.menu)} /><JsonLd data={menuLd([...menu, ...counters])} />
    <PageHero title="A feast of" em="Malabar flavours" text="Every dish we serve at your celebration, from biriyanis and breads to curries and pickles, gathered in one place." img="/img/story-thali.webp" />

    <section className="section text-ivory">
      <div className="wrap grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
        <h2 className="d2 lg:col-span-7"><SplitText text="Elegance in every event." em="Excellence in every detail." /></h2>
        <Reveal className="lg:col-span-4 lg:col-start-9">
          <p className="lede text-ivory/75">At Elysian Event Management, every event has a story, and we make yours extraordinary through elegant designs, seamless planning and memorable experiences.</p>
          <a href="/elysian-brochure.pdf" download="Elysian-Brochure.pdf" className="btn btn-glass mt-9">Download brochure <DownloadSimple weight="light" size={18} /></a>
        </Reveal>
      </div>
    </section>

    <section className="section text-ivory">
      <Card title="The Elysian" em="menu" cats={menu} note={menuTagline} label="Menu courses" />
      <div className="wrap my-28 md:my-44"><Photo src="/img/g-desserts.webp" alt="Table of desserts and flowers" className="aspect-[4/5] sm:aspect-[2/1]" position="object-[50%_78%]" sizes="100vw" /></div>
      <Card title="Counters and" em="sweet endings" cats={counters} note={countersTagline} label="Live counters" />
      <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-3 px-5">
        <Link href="/contact" className="btn">Plan your menu <ArrowRight weight="light" size={18} /></Link>
        <a href="/elysian-brochure.pdf" download="Elysian-Brochure.pdf" className="btn btn-glass">Download as PDF</a>
      </Reveal>
    </section>

    <section className="section text-ivory">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="d2"><SplitText text="Visit us in" em="Malappuram" /></h2>
          <Reveal><p className="lede mt-8 max-w-md text-ivory/75">Join us for a journey of beautiful celebrations, creative experiences and memories that last a lifetime.</p></Reveal>
        </div>
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <ul className="border-t border-ivory/15">
            {brand.contacts.map((c) => (
              <li key={c.tel} className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 py-6">
                <a href={`tel:${c.tel}`} className="d3 transition duration-500 hover:text-gold-light">{c.phone}</a>
                <a href={c.wa} target="_blank" rel="noopener" aria-label={`WhatsApp ${c.name}`} className="link text-sm">WhatsApp</a>
              </li>
            ))}
            <li className="border-b border-ivory/15 py-6"><a href="mailto:elysianevents.in@gmail.com" className="break-all text-xl font-light transition duration-500 hover:text-gold-light">elysianevents.in@gmail.com</a></li>
            <li className="border-b border-ivory/15 py-6"><a href={`https://${brand.site}`} className="text-xl font-light transition duration-500 hover:text-gold-light">{brand.site}</a></li>
          </ul>
        </Reveal>
      </div>
    </section>

    <Faq items={menuFaq} title="About the" em="menu" />
    <CTA />
  </>);
}

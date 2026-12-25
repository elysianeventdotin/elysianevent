import { services, catering, slug } from '@/lib/services';
import PageHero from '@/components/PageHero';
import { Reveal, Rise3D, SplitText, Photo } from '@/components/Motion';
import CateringPanels from '@/components/CateringPanels';
import { alt } from '@/lib/alts';
import CTA from '@/components/CTA';
import { pageMeta, pages, crumbsLd, servicesLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
export const metadata = pageMeta(pages.services);
// Column spans per pair, chosen so portrait photographs get the narrow side.
const span = ['lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-6', 'lg:col-span-6', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
export default function Services() {
  return (<>
    <JsonLd data={crumbsLd(pages.services)} /><JsonLd data={servicesLd} />
    <PageHero title="Everything your day needs," em="together" text="One team for the flowers, the stage, the light, the sound, the photographs and the food." img="/img/hdr-services.webp" />
    <section className="section text-ivory">
      <div className="wrap">
        <h2 className="d2 max-w-[14ch]"><SplitText text="Ten ways we care for" em="your celebration" /></h2>
        <div className="mt-20 grid gap-x-8 gap-y-16 md:mt-28 lg:grid-cols-12 lg:gap-y-28">
          {services.map(({ name, text, img }, i) => (
            <article key={name} id={slug(name)} className={`scroll-mt-28 ${span[i]}`}>
              <Photo turn={i % 2 ? -1 : 1} src={img} alt={alt(img)} position={img.includes('photography') ? 'object-[50%_8%]' : undefined} className="h-[26rem] lg:h-[min(40vw,38rem)]" />
              <Reveal className="mt-6 grid gap-2 sm:grid-cols-[1fr_1.3fr] sm:gap-8"><h3 className="d3">{name}</h3><p className="leading-relaxed text-ivory/70">{text}</p></Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section id="for-every-table" className="section text-ivory">
      <div className="wrap">
        <div className="mb-14 grid items-end gap-8 md:mb-20 lg:grid-cols-12">
          <h2 className="d2 lg:col-span-8"><SplitText text="Event catering" em="made simple" /></h2>
          <Reveal className="lg:col-span-4"><p className="lede text-ivory/75">Delicious food and seamless catering for your most special moments.</p></Reveal>
        </div>
        <Rise3D><CateringPanels items={catering.map(({ name, text, img }) => ({ name, text, img }))} /></Rise3D>
      </div>
    </section>
    <CTA />
  </>);
}

import Image from 'next/image';
import HeroTitle from './HeroTitle';
import { HeroDrift } from './Motion';
import { alt } from '@/lib/alts';
/** Type on dark ground, then the photograph at full strength, straddling into the page below. */
export default function PageHero({ title, em, text, img, position = 'object-center' }: { title: string; em: string; text: string; img: string; position?: string }) {
  return (
    <section className="relative bg-forest-ink pt-40 text-ivory md:pt-52">
      <div className="absolute inset-x-0 bottom-0 h-[16vw] bg-ivory" aria-hidden="true" />
      <div className="wrap relative grid items-end gap-10 lg:grid-cols-12">
        <HeroTitle lines={[title]} em={em} className="lg:col-span-9 lg:!text-[clamp(4rem,8vw,9rem)]" />
        <p className="lede fade-up max-w-sm text-ivory/75 lg:col-span-3 lg:pb-4" style={{ animationDelay: '.9s' }}>{text}</p>
      </div>
      <div className="wrap relative mt-16 md:mt-24">
        <div className="fade-up relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]" style={{ animationDelay: '.6s' }}>
          <HeroDrift className="absolute inset-x-0 -bottom-[2%] -top-[30%]">
            <Image src={img} alt={alt(img)} fill priority quality={90} sizes="100vw" className={`settle object-cover ${position}`} />
          </HeroDrift>
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import HeroTitle from './HeroTitle';
import { Expand } from './Motion';
import { alt } from '@/lib/alts';
/** Type on dark ground, then the photograph at full strength, straddling into the page below. */
export default function PageHero({ title, em, text, img, position = 'object-center' }: { title: string; em: string; text: string; img: string; position?: string }) {
  return (
    <section className="relative pt-40 text-ivory md:pt-56">
      <div className="wrap relative grid items-end gap-8 lg:grid-cols-12">
        <HeroTitle lines={[title]} em={em} className="lg:col-span-9" />
        <p className="lede fade-up max-w-sm text-ivory/75 lg:col-span-3" style={{ animationDelay: '.45s' }}>{text}</p>
      </div>
      <Expand className="relative mt-14 h-[66svh] overflow-hidden md:mt-20 lg:h-[82svh]">
        <Image src={img} alt={alt(img)} fill priority fetchPriority="high" quality={60} sizes="100vw" className={`settle object-cover ${position}`} />
      </Expand>
    </section>
  );
}

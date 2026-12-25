import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { Reveal, SplitText, Photo } from './Motion';
export default function CTA() {
  return (
    <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-forest-ink text-ivory">
      <Photo src="/img/g-longtable.webp" alt="" flush className="!absolute inset-0" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-ink via-forest-ink/75 md:via-forest-ink/45 to-forest-ink/20" />
      <div className="wrap relative grid items-end gap-10 py-20 md:py-28 lg:grid-cols-12">
        <h2 className="d1 lg:col-span-8"><SplitText text="Reserve your" em="date today" /></h2>
        <Reveal className="lg:col-span-4">
          <p className="lede max-w-md text-ivory/85">Tell us about your gathering. We will listen first, then shape the food, flowers and light around it.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn">Reserve your date <ArrowRight weight="light" size={18} /></Link>
            <Link href="/brochure" className="btn btn-glass">Browse the food menu</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

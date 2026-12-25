import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { Reveal, SplitText, Photo, Statement } from '@/components/Motion';
import { alt } from '@/lib/alts';
import CTA from '@/components/CTA';
export const metadata: Metadata = { title: 'Our Story', description: 'Elysian Event Management began in 2025 with a simple belief: celebrations should feel natural, generous and calm.' };
const steps = [
  { t: 'Consult', d: 'We sit with you, listen to the story of your day and understand your guests, your tastes and your budget.' },
  { t: 'Design', d: 'Menus, flowers, stage, light and sound come together in one plan you can see and shape before anything is booked.' },
  { t: 'Prepare', d: 'Ingredients are chosen fresh, décor is assembled with care and every team member knows their part.' },
  { t: 'Celebrate', d: 'On the day we work quietly in the background, so you can be fully present with the people you love.' },
];
const values = [
  { t: 'Natural', d: 'Fresh flowers, seasonal produce and settings that let the place breathe.' },
  { t: 'Warm', d: 'Hospitality that feels personal, the way family would host.' },
  { t: 'Honest', d: 'The best service at a lower cost, with clear plans and no surprises.' },
  { t: 'Graceful', d: 'Elegance in the small things: a folded napkin, a lit path, a perfect plate.' },
];
export default function OurStory() {
  return (<>
    <PageHero title="Born from a love of" em="gathering" text="Elysian began in 2025 with one quiet promise: to make your dream day beautiful, and to make it simple." img="/img/hdr-story.webp" />
    <section className="section bg-ivory text-forest">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:self-center">
          <h2 className="d2"><SplitText text="A table, a garden, and" em="the people around it" /></h2>
          <Reveal className="lede mt-10 max-w-xl space-y-6 text-forest-ink/80">
            <p>We started Elysian in Kerala in 2025 because we kept seeing the same thing: families spending their celebration worrying instead of enjoying. So we brought catering, decoration, stage, lighting, sound and photography under one caring team.</p>
          </Reveal>
        </div>
        <Photo src="/img/g-couple.webp" alt="Couple standing under a canopy of flowers" className="aspect-[4/5] lg:col-span-5 lg:col-start-8" />
      </div>
      <div className="wrap mt-28 md:mt-48">
        <Statement className="d2 max-w-[22ch] !leading-[1.06]" text="Cook with what is fresh and in season. Decorate with what grows. Light softly. Serve generously. And keep the cost fair." />
        <div className="mt-20 grid gap-x-6 gap-y-12 md:mt-28 md:grid-cols-3">
          {[['/img/story-setting.webp', 'Set with care', ''], ['/img/story-thali.webp', 'Cooked with patience', 'md:mt-24'], ['/img/story-dining.webp', 'Dressed with flowers', 'md:mt-48']].map(([src, cap, off]) => (
            <figure key={src} className={off}>
              <Photo src={src} alt={alt(src)} className="aspect-[4/5]" sizes="(max-width:768px) 100vw, 33vw" />
              <figcaption className="d3 mt-5">{cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
    <section className="section bg-forest-ink text-ivory">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <h2 className="d2 self-start lg:sticky lg:top-36 lg:col-span-5"><SplitText text="Four" em="gentle steps" /></h2>
        <ol className="border-t border-ivory/20 lg:col-span-7">
          {steps.map(({ t, d }, i) => (
            <li key={t} className="border-b border-ivory/20 py-10 md:py-14"><Reveal className="grid gap-4 md:grid-cols-[4rem_1fr_1.4fr] md:gap-8">
              <span className="font-display text-2xl italic text-gold" aria-hidden="true">{i + 1}</span>
              <h3 className="font-display text-4xl font-light md:text-5xl">{t}</h3><p className="leading-relaxed text-ivory/75">{d}</p>
            </Reveal></li>
          ))}
        </ol>
      </div>
    </section>
    <section className="section bg-cream text-forest">
      <div className="wrap">
        <h2 className="d2"><SplitText text="What we" em="hold dear" /></h2>
        <dl className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {values.map(({ t, d }, i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t border-forest/25 pt-6"><dt className="d3">{t}</dt><dd className="mt-4 leading-relaxed text-forest-ink/75">{d}</dd></Reveal>
          ))}
        </dl>
      </div>
    </section>
    <CTA />
  </>);
}

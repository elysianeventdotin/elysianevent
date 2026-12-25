'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SplitText } from './Motion';
import { alt } from '@/lib/alts';
const tiles = [
  { src: '/img/g-ritual.webp', cap: 'Ceremony', w: 'w-[82vw] lg:w-[78vh]' },
  { src: '/img/g-couple.webp', cap: 'Moments', w: 'w-[64vw] lg:w-[38vh]' },
  { src: '/img/g-desserts.webp', cap: 'Sweet tables', w: 'w-[64vw] lg:w-[38vh]' },
  { src: '/img/g-outdoor-stage.webp', cap: 'Garden stages', w: 'w-[82vw] lg:w-[78vh]' },
  { src: '/img/g-table.webp', cap: 'Candlelit tables', w: 'w-[64vw] lg:w-[38vh]' },
  { src: '/img/g-arch.webp', cap: 'Floral arches', w: 'w-[64vw] lg:w-[38vh]' },
];
/** Desktop: the strip travels sideways as the page scrolls. Touch and reduced motion: a plain swipeable strip. */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const mq = matchMedia('(min-width:1024px) and (hover:hover) and (prefers-reduced-motion:no-preference)');
    const f = () => setDist(mq.matches && track.current ? Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth) : 0);
    f(); addEventListener('resize', f); mq.addEventListener('change', f);
    return () => { removeEventListener('resize', f); mq.removeEventListener('change', f); };
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  return (
    <section ref={ref} className="relative bg-ivory" style={dist ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={dist ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16' : 'overflow-hidden py-24'}>
        <div className="wrap"><h2 className="d2 text-forest"><SplitText text="You enjoy" em="the moments" /></h2></div>
        <div className={dist ? '' : 'no-bar snap-x snap-mandatory scroll-px-5 overflow-x-auto'} tabIndex={dist ? undefined : 0} role="group" aria-label="Photographs">
          <motion.div ref={track} style={{ x }} className="mt-10 flex w-max gap-4 px-[clamp(1.25rem,4.5vw,5rem)] lg:mt-12 lg:gap-6">
            {tiles.map((t) => (
              <figure key={t.src} className={`${t.w} shrink-0 snap-start`}>
                <div className="relative h-[96vw] max-h-[34rem] overflow-hidden lg:h-[54vh] lg:max-h-none"><Image src={t.src} alt={alt(t.src)} fill sizes="(max-width:1024px) 82vw, 50vw" className="object-cover" /></div>
                <figcaption className="mt-4 font-display text-2xl text-forest">{t.cap}</figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

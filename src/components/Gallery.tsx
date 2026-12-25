'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import * as m from 'framer-motion/m';
import { useScroll, useTransform, type MotionValue } from 'framer-motion';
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
type Tile = (typeof tiles)[number];
/** One frame on a curved wall: it turns to face the viewer as it passes the centre. */
function Frame({ t, x, bend }: { t: Tile; x: MotionValue<number>; bend: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const off = useTransform(x, (v) => {
    const el = ref.current; if (!bend || !el) return 0;
    const w = document.documentElement.clientWidth;
    return Math.max(-1, Math.min(1, (el.offsetLeft + el.offsetWidth / 2 + v - w / 2) / (w * 0.62)));
  });
  const rotateY = useTransform(off, (v) => v * -38);
  const z = useTransform(off, (v) => Math.abs(v) * Math.abs(v) * 170 - 60 * (bend ? 1 : 0));
  return (
    <m.figure ref={ref} style={bend ? { rotateY, z, transformPerspective: 1300 } : undefined} className={`${t.w} shrink-0 snap-start`}>
      <div className="relative h-[96vw] max-h-[34rem] overflow-hidden rounded-[1.5rem] lg:h-[54vh] lg:max-h-none"><Image src={t.src} alt={alt(t.src)} fill sizes="(max-width:1024px) 82vw, 50vw" className="object-cover" /></div>
      <figcaption className="mt-4 text-lg font-light text-ivory/80">{t.cap}</figcaption>
    </m.figure>
  );
}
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
    <section ref={ref} className="relative" style={dist ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={dist ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16' : 'overflow-hidden py-24'}>
        <div className="wrap"><h2 className="d2 text-ivory"><SplitText text="A glimpse of" em="the feeling" /></h2></div>
        <div className={dist ? '' : 'no-bar snap-x snap-mandatory scroll-px-5 overflow-x-auto'} tabIndex={dist ? undefined : 0} role="group" aria-label="Photographs">
          <m.div ref={track} style={{ x }} className="relative mt-10 flex w-max gap-4 px-[clamp(1.25rem,4.5vw,5rem)] lg:mt-12 lg:gap-6">
            {tiles.map((t) => <Frame key={t.src} t={t} x={x} bend={dist > 0} />)}
          </m.div>
        </div>
      </div>
    </section>
  );
}

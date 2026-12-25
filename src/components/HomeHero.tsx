'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import * as m from 'framer-motion/m';
import { useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import HeroTitle from './HeroTitle';
import { brand } from '@/lib/brand';
const LightField = dynamic(() => import('./LightField'), { ssr: false });

function Chapter({ p, at, children }: { p: MotionValue<number>; at: [number, number, number, number]; children: ReactNode }) {
  // -1 before the chapter, 0 while it holds, 1 after it: text swings through on the X axis.
  const s = useTransform(p, (v) => (v < at[1] ? Math.max(-1, (v - at[1]) / (at[1] - at[0])) : v > at[2] ? Math.min(1, (v - at[2]) / (at[3] - at[2])) : 0));
  const opacity = useTransform(s, (v) => 1 - Math.abs(v));
  const y = useTransform(s, (v) => v * -110);
  const rotateX = useTransform(s, (v) => v * 42);
  const visibility = useTransform(opacity, (o) => (o < 0.02 ? 'hidden' : 'visible'));
  return <m.div style={{ opacity, y, rotateX, visibility, transformPerspective: 1100 }} className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2"><div className="lg:-translate-y-1/2">{children}</div></m.div>;
}
export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<'wait' | 'light' | 'photo'>('wait');
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setMode('photo'); return; }
    const go = () => setMode('light');
    if (!('requestIdleCallback' in window)) { const t = setTimeout(go, 200); return () => clearTimeout(t); }
    const id = requestIdleCallback(go, { timeout: 1500 }); return () => cancelIdleCallback(id);
  }, []);
  const fail = useCallback(() => setMode('photo'), []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section ref={ref} className="relative h-[340svh]">
      <div className="sticky top-0 h-[100svh] min-h-[36rem] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_45%,rgba(40,92,65,.5),transparent_70%)] max-lg:bg-[radial-gradient(90%_45%_at_50%_32%,rgba(40,92,65,.55),transparent_75%)]" />
        {mode === 'light' && <LightField progress={p} onFail={fail} />}
        {mode === 'photo' && <Image src="/img/hero-buffet.webp" alt="" fill sizes="100vw" className="object-cover opacity-80 max-lg:!h-3/5" />}
        {mode === 'photo' && <div className="absolute inset-0 bg-gradient-to-r from-forest-ink via-forest-ink/60 to-transparent" />}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-transparent via-forest-ink/80 to-transparent lg:hidden" />
        <div className="wrap relative h-full">
          <div className="relative h-full pb-12 [&>*]:mx-0">
            <div className="absolute inset-x-0 bottom-28 top-0 sm:bottom-16 lg:bottom-0">
              <Chapter p={p} at={[-0.2, -0.1, 0.14, 0.24]}>
                <HeroTitle lines={['Event catering']} em="made simple" />
                <div className="fade-up" style={{ animationDelay: '.5s' }}>
                  <p className="lede mt-6 max-w-md text-ivory/75 lg:mt-8">Event management and catering from Malappuram, Kerala. Delicious food, real flowers and warm light for your most special moments.</p>
                  <div className="mt-8 flex items-center gap-2 sm:gap-3 lg:mt-10 max-sm:[&>*]:flex-auto max-sm:[&>*]:gap-2 max-sm:[&>*]:whitespace-nowrap max-sm:[&>*]:px-3 max-sm:[&>*]:text-[.85rem]">
                    <Link href="/contact" className="btn">Reserve your date <ArrowRight weight="light" size={18} /></Link>
                    <a href={`tel:${brand.contacts[0].tel}`} className="btn btn-glass">Call us</a>
                  </div>
                </div>
              </Chapter>
              <Chapter p={p} at={[0.34, 0.43, 0.56, 0.65]}>
                <h2 className="d1">Delicious food, <span className="block text-gold-light">beautifully served</span></h2>
                <p className="lede mt-6 max-w-md text-ivory/75 lg:mt-8">Fresh produce, fragrant spices and recipes cooked with patience.</p>
              </Chapter>
              <Chapter p={p} at={[0.76, 0.86, 1.1, 1.2]}>
                <h2 className="d1">Every detail, <span className="block text-gold-light">one gentle hand</span></h2>
                <p className="lede mt-6 max-w-md text-ivory/75 lg:mt-8">You enjoy the moments. We take care of everything around them.</p>
              </Chapter>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

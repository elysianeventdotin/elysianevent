'use client';
import * as m from 'framer-motion/m';
import { MotionConfig, LazyMotion, domAnimation, useScroll, useTransform, type MotionValue, type Variants } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
const ease = [0.22, 1, 0.36, 1] as const;
const inOut = [0.76, 0, 0.24, 1] as const;

const calm = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const settle = (v: number) => (calm() ? 0 : Math.pow(1 - Math.min(1, Math.max(0, v)), 1.6));

/** Lies back in space below the fold and stands up as it is scrolled into view. */
export function Rise3D({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
  const rotateX = useTransform(p, (v) => settle(v) * 48);
  const scale = useTransform(p, (v) => 1 - settle(v) * 0.16);
  return <div ref={ref}><m.div className={className} style={{ rotateX, scale, transformPerspective: 1300, transformOrigin: '50% 0%' }}>{children}</m.div></div>;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict><MotionConfig reducedMotion="user">{children}</MotionConfig></LazyMotion>;
}

export function Reveal({ children, delay = 0, className = '', y = 32 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return <m.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.2, delay, ease }}>{children}</m.div>;
}

/** Heading whose words rise from behind their baseline. `em` is set in gold. */
export function SplitText({ text, em, delay = 0 }: { text: string; em?: string; delay?: number }) {
  const words = [...text.split(' ').map((w) => ({ w, i: false })), ...(em ? em.split(' ').map((w) => ({ w, i: true })) : [])];
  return (
    <m.span initial="h" whileInView="s" viewport={{ once: true, amount: 0.3 }}>
      <span>
        {words.map(({ w, i }, n) => (
          <span key={n}>
            <span className="-mx-[.08em] -mb-[.2em] inline-block overflow-hidden px-[.08em] pb-[.2em] align-bottom">
              <m.span style={{ transformPerspective: 700, transformOrigin: '50% 100%' }} className={`inline-block ${i ? 'text-gold-light' : ''}`} variants={{ h: { y: '115%', rotateX: -75 }, s: { y: 0, rotateX: 0, transition: { duration: 1.3, delay: delay + n * 0.06, ease } } }}>{w}</m.span>
            </span>{' '}
          </span>
        ))}
      </span>
    </m.span>
  );
}

const clip: Variants = { h: { clipPath: 'inset(100% 0% 0% 0% round 1.5rem)' }, s: { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', transition: { duration: 1.5, ease: inOut } } };

/** Photograph that unveils from below, then drifts gently against the scroll. */
export function Photo({ src, alt, className = '', sizes = '(max-width:768px) 100vw, 50vw', drift = 6, position = 'object-center', priority = false, flush = false, turn = 0 }: { turn?: number; flush?: boolean; src: string; alt: string; className?: string; sizes?: string; drift?: number; position?: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${drift}%`, `${drift}%`]);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 0.4'] });
  const k = flush ? 0 : 1;
  const rotateX = useTransform(enter, (v) => settle(v) * 34 * k);
  const rotateY = useTransform(enter, (v) => settle(v) * 26 * turn * k);
  const z = useTransform(enter, (v) => settle(v) * -260 * k);
  return (
    <m.div ref={ref} style={flush ? undefined : { rotateX, rotateY, z, transformPerspective: 1300 }} className={`relative ${className}`} initial="h" whileInView="s" viewport={{ once: true, amount: 0.15 }}>
      <m.div variants={flush ? undefined : clip} className="absolute inset-0 overflow-hidden">
        <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[7%]">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />
        </m.div>
      </m.div>
    </m.div>
  );
}

/** A framed photograph that opens to the full width of the screen as the page moves. */
export function Expand({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const clipPath = useTransform(scrollY, [0, 560], ['inset(0% 4.5% 0% 4.5% round 28px)', 'inset(0% 0% 0% 0% round 0px)']);
  return <m.div className={className} style={{ clipPath }}>{children}</m.div>;
}

function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.42, 1]);
  return <m.span style={{ opacity }}>{children}{' '}</m.span>;
}
/** A statement that comes to light word by word as it is read down the page. */
export function Statement({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] });
  const words = text.split(' ');
  return <p ref={ref} className={className}>{words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}</p>;
}

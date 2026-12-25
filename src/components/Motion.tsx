'use client';
import { motion, MotionConfig, useScroll, useTransform, type MotionValue, type Variants } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
const ease = [0.22, 1, 0.36, 1] as const;
const inOut = [0.76, 0, 0.24, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children, delay = 0, className = '', y = 32 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.2, delay, ease }}>{children}</motion.div>;
}

/** Heading whose words rise from behind their baseline. `em` is set in italic. */
export function SplitText({ text, em, delay = 0 }: { text: string; em?: string; delay?: number }) {
  const words = [...text.split(' ').map((w) => ({ w, i: false })), ...(em ? em.split(' ').map((w) => ({ w, i: true })) : [])];
  return (
    <motion.span initial="h" whileInView="s" viewport={{ once: true, amount: 0.3 }}>
      <span className="sr-only">{em ? `${text} ${em}` : text}</span>
      <span aria-hidden="true">
        {words.map(({ w, i }, n) => (
          <span key={n}>
            <span className="-mx-[.08em] -mb-[.2em] inline-block overflow-hidden px-[.08em] pb-[.2em] align-bottom">
              <motion.span className={`inline-block ${i ? 'italic' : ''}`} variants={{ h: { y: '115%' }, s: { y: 0, transition: { duration: 1.3, delay: delay + n * 0.06, ease } } }}>{w}</motion.span>
            </span>{' '}
          </span>
        ))}
      </span>
    </motion.span>
  );
}

const clip: Variants = { h: { clipPath: 'inset(100% 0% 0% 0%)' }, s: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.5, ease: inOut } } };

/** Photograph that unveils from below, then drifts gently against the scroll. */
export function Photo({ src, alt, className = '', sizes = '(max-width:768px) 100vw, 50vw', drift = 6, position = 'object-center', priority = false }: { src: string; alt: string; className?: string; sizes?: string; drift?: number; position?: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${drift}%`, `${drift}%`]);
  return (
    <motion.div ref={ref} className={`relative ${className}`} initial="h" whileInView="s" viewport={{ once: true, amount: 0.15 }}>
      <motion.div variants={clip} className="absolute inset-0 overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[7%]">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${position}`} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroDrift({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 140]);
  return <motion.div className={className} style={{ y }}>{children}</motion.div>;
}

function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children}{' '}</motion.span>;
}
/** A statement that comes to light word by word as it is read down the page. */
export function Statement({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] });
  const words = text.split(' ');
  return <p ref={ref} className={className}>{words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}</p>;
}

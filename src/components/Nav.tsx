'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import * as m from 'framer-motion/m';
import { AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { brand } from '@/lib/brand';
const links = [['/', 'Home'], ['/our-story', 'Our Story'], ['/services', 'Services'], ['/brochure', 'Food Menu'], ['/contact', 'Contact']];
const ease = [0.76, 0, 0.24, 1] as const;
export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.documentElement.style.overflow = 'hidden';
    addEventListener('keydown', esc);
    return () => { document.documentElement.style.overflow = ''; removeEventListener('keydown', esc); };
  }, [open]);
  return (<>
    <header className={`fixed inset-x-0 top-0 z-50 text-ivory transition-all duration-700 ease-lux ${scrolled ? 'pt-3' : 'pt-5 md:pt-7'}`}>
      <nav className={`mx-auto grid w-[calc(100%-1.5rem)] rounded-full px-5 transition-all duration-700 ease-lux md:px-7 ${scrolled ? 'glass max-w-5xl bg-forest-ink/85 py-2' : 'max-w-[92rem] py-2'} grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]`} aria-label="Main">
        <Link href="/" aria-label="Elysian home" className="justify-self-start"><Logo variant="white" className={`transition-all duration-700 ease-lux ${scrolled ? 'h-11' : 'h-16 md:h-[4.5rem]'}`} /></Link>
        <ul className="hidden items-center gap-10 lg:flex">
          {links.slice(1).map(([h, l]) => (
            <li key={h}><Link href={h} aria-current={path === h ? 'page' : undefined} className="group relative py-2 text-[.9rem] text-ivory/85 transition duration-500 hover:text-ivory aria-[current]:text-gold-light">
              {l}<span className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-700 ease-lux ${path === h ? '' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </Link></li>
          ))}
        </ul>
        <Link href="/contact" className="btn btn-glass !hidden justify-self-end !px-5 !py-2.5 lg:!inline-flex">Reserve your date</Link>
        <button className="-mr-2 flex h-11 items-center gap-3 px-2 text-[.9rem] lg:hidden" onClick={() => setOpen(true)} aria-expanded={open}>Menu<span className="flex w-6 flex-col gap-[6px]" aria-hidden="true"><i className="h-px bg-current" /><i className="h-px bg-current" /></span></button>
      </nav>
    </header>
    <AnimatePresence>
      {open && (
        <m.div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-forest-ink px-5 py-6 text-ivory" initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ clipPath: 'inset(0% 0% 100% 0%)' }} transition={{ duration: 0.8, ease }}>
          <div className="flex items-center justify-between"><Logo variant="white" className="h-16" /><button autoFocus className="-mr-2 h-11 px-2 text-[.9rem]" onClick={() => setOpen(false)}>Close</button></div>
          <ul className="my-auto py-10">{links.map(([h, l], i) => (
            <li key={h} className="overflow-hidden border-b border-ivory/15">
              <m.div initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.3 + i * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                <Link href={h} onClick={() => setOpen(false)} className={`block py-4 text-[2.1rem] font-extralight leading-tight tracking-tight ${path === h ? 'text-gold-light' : ''}`}>{l}</Link>
              </m.div>
            </li>
          ))}</ul>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-ivory/80">{brand.contacts.map((c) => <a key={c.tel} href={`tel:${c.tel}`} className="py-2">{c.phone}</a>)}</div>
        </m.div>
      )}
    </AnimatePresence>
  </>);
}

'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { alt } from '@/lib/alts';
type Item = { name: string; text: string; img: string; id: string };
/** Large typographic index. On desktop the photograph beside it follows the row in focus. */
export default function ServiceIndex({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-16 lg:grid-cols-12">
      <ul className="border-t border-ivory/15 lg:col-span-7">
        {items.map((s, i) => (
          <li key={s.id} className="border-b border-ivory/15">
            <Link href={`/services#${s.id}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="group flex items-center gap-5 py-4 lg:grid lg:grid-cols-[1.1fr_1fr] lg:h-[5.5rem] lg:gap-8 lg:py-0">
              <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl lg:hidden"><Image src={s.img} alt="" fill sizes="64px" className="object-cover" /></span>
              <span className={`text-[1.55rem] font-extralight leading-none tracking-tight transition-all duration-700 ease-lux lg:text-[clamp(1.8rem,2.6vw,2.7rem)] ${on === i ? 'lg:translate-x-3 lg:text-gold-light' : ''}`}>{s.name}</span>
              <span className={`hidden text-[.95rem] leading-relaxed text-ivory/70 transition-opacity duration-700 lg:block ${on === i ? 'opacity-100' : 'opacity-0'}`}>{s.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 h-[min(74vh,46rem)] overflow-hidden rounded-[1.75rem] bg-forest-deep">
          {items.map((s, i) => (
            <div key={s.id} aria-hidden={on !== i} className={`absolute inset-0 transition-[clip-path] ease-[cubic-bezier(.76,0,.24,1)] ${on === i ? 'z-10 duration-[900ms] [clip-path:inset(0_0_0_0)]' : 'z-0 delay-[900ms] duration-0 [clip-path:inset(100%_0_0_0)]'}`}>
              <Image src={s.img} alt={alt(s.img)} fill sizes="40vw" className={`object-cover transition-transform duration-[1600ms] ease-lux ${on === i ? 'scale-100' : 'scale-110'}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

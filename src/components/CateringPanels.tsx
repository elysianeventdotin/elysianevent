'use client';
import Image from 'next/image';
import { useState } from 'react';
import { alt } from '@/lib/alts';
/** Four tall panels; the one under the pointer or focus opens. Stacked on small screens. */
export default function CateringPanels({ items }: { items: { name: string; text: string; img: string }[] }) {
  const [on, setOn] = useState(1);
  return (
    <div className="flex flex-col gap-3 text-ivory lg:h-[min(80vh,46rem)] lg:flex-row">
      {items.map((c, i) => (
        <div key={c.name} tabIndex={0} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={`relative h-[24rem] overflow-hidden rounded-[1.5rem] transition-[flex-grow] duration-[1200ms] ease-lux lg:h-auto lg:min-w-0 lg:basis-0 ${on === i ? 'lg:grow-[3.2]' : 'lg:grow'}`}>
          <Image src={c.img} alt={alt(c.img)} fill sizes="(max-width:1024px) 100vw, 55vw" className={`object-cover ${c.img.includes('cat-wedding') ? 'origin-bottom scale-[1.35] object-bottom' : ''}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-ink/95 via-forest-ink/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 lg:p-8">
            <h3 className="d3">{c.name}</h3>
            <div className={`grid transition-[grid-template-rows,opacity] duration-[900ms] ease-lux ${on === i ? 'lg:grid-rows-[1fr] lg:opacity-100' : 'lg:grid-rows-[0fr] lg:opacity-0'}`}>
              <p className="max-w-sm overflow-hidden leading-relaxed text-ivory/85 lg:w-[22rem]"><span className="block pt-3">{c.text}</span></p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

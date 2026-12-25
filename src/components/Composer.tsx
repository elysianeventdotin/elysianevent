'use client';
import { useState } from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { SplitText, Rise3D } from './Motion';
import { brand } from '@/lib/brand';
const events = ['Wedding', 'Engagement', 'Birthday', 'Corporate event', 'Private dining'];
const extras = ['Catering', 'Decoration', 'Stage', 'Lighting', 'Sound', 'Photography'];
const list = (a: string[]) => new Intl.ListFormat('en', { type: 'conjunction' }).format(a);
/** Visitors assemble their event; the sentence they build becomes the WhatsApp message. */
export default function Composer() {
  const [event, setEvent] = useState(events[0]);
  const [guests, setGuests] = useState(300);
  const [picked, setPicked] = useState(['Catering', 'Decoration']);
  const [date, setDate] = useState('');
  const toggle = (x: string) => setPicked((p) => (p.includes(x) ? p.filter((y) => y !== x) : extras.filter((y) => y === x || p.includes(y))));
  const when = date ? new Date(`${date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const about = `${/^[aeiou]/i.test(event) ? 'An' : 'A'} ${event.toLowerCase()} for ${guests}${guests === 1500 ? ' or more' : ''} guests${picked.length ? ` with ${list(picked).toLowerCase()}` : ''}${when ? ` on ${when}` : ''}.`;
  const href = `${brand.contacts[0].wa}?text=${encodeURIComponent(`Hello Elysian, I am planning an event.\n${about}`)}`;
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="d2"><SplitText text="Shape your event," em="see it take form" /></h2>
        <Rise3D className="glass mt-14 grid overflow-hidden rounded-[1.75rem] md:mt-20 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-11 p-6 md:p-12">
            <fieldset><legend className="label mb-4 text-ivory/70">The occasion</legend>
              <div className="flex flex-wrap gap-2">{events.map((e) => <label key={e} className="chip"><input type="radio" name="occasion" checked={event === e} onChange={() => setEvent(e)} className="sr-only" />{e}</label>)}</div>
            </fieldset>
            <div><label htmlFor="c-guests" className="label flex items-baseline justify-between text-ivory/70">Guests <output htmlFor="c-guests" className="text-3xl font-extralight tabular-nums tracking-tight text-ivory">{guests}{guests === 1500 && '+'}</output></label>
              <input id="c-guests" type="range" min={20} max={1500} step={10} value={guests} onChange={(e) => setGuests(+e.target.value)} className="range mt-4" style={{ '--v': `${((guests - 20) / 1480) * 100}%` } as React.CSSProperties} />
            </div>
            <fieldset><legend className="label mb-4 text-ivory/70">What we bring</legend>
              <div className="flex flex-wrap gap-2">{extras.map((x) => <label key={x} className="chip"><input type="checkbox" checked={picked.includes(x)} onChange={() => toggle(x)} className="sr-only" />{x}</label>)}</div>
            </fieldset>
            <label className="block max-w-xs"><span className="label text-ivory/70">Date, if you have one</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field" /></label>
          </div>
          <div className="flex flex-col justify-between gap-12 border-t border-ivory/10 bg-gold/[.07] p-6 md:p-12 lg:border-l lg:border-t-0">
            <p className="d3 !leading-snug text-ivory" aria-live="polite">{about}</p>
            <div>
              <a href={href} target="_blank" rel="noopener" className="btn w-full">Send to Elysian on WhatsApp <WhatsappLogo weight="light" size={20} /></a>
              <p className="mt-5 text-sm leading-relaxed text-ivory/65">This opens WhatsApp with your plan written out. You can change it before sending.</p>
            </div>
          </div>
        </Rise3D>
      </div>
    </section>
  );
}

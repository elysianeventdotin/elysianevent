'use client';
import { useState } from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { brand } from '@/lib/brand';
const types = ['Wedding', 'Engagement', 'Birthday', 'Corporate Event', 'Private Dining', 'Other'];
export default function EnquiryForm() {
  const [to, setTo] = useState(brand.contacts[0].wa);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget); const g = (k: string) => String(f.get(k) || '').trim();
    const msg = [`Hello Elysian, I would like to reserve a date.`, `Name: ${g('name')}`, `Phone: ${g('phone')}`, `Event: ${g('type')}`, `Date: ${g('date')}`, `Guests: ${g('guests')}`, g('message') && `Message: ${g('message')}`].filter(Boolean).join('\n');
    window.open(`${to}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }
  return (
    <form onSubmit={submit} className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      <label className="block"><span className="label text-forest-ink/75">Name</span><input required name="name" autoComplete="name" className="field" placeholder="Your full name" /></label>
      <label className="block"><span className="label text-forest-ink/75">Phone</span><input required name="phone" type="tel" autoComplete="tel" className="field" placeholder="+91" /></label>
      <label className="block"><span className="label text-forest-ink/75">Event type</span><select required name="type" className="field" defaultValue=""><option value="" disabled>Select an event</option>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label className="block"><span className="label text-forest-ink/75">Date</span><input required name="date" type="date" className="field" /></label>
      <label className="block"><span className="label text-forest-ink/75">Guests</span><input name="guests" type="number" min={1} className="field" placeholder="Approximate count" /></label>
      <label className="block"><span className="label text-forest-ink/75">Send to</span><select value={to} onChange={(e) => setTo(e.target.value)} className="field">{brand.contacts.map((c) => <option key={c.wa} value={c.wa}>{c.name}</option>)}</select></label>
      <label className="block sm:col-span-2"><span className="label text-forest-ink/75">Message</span><textarea name="message" rows={4} className="field" placeholder="Tell us about the day you imagine" /></label>
      <button className="btn btn-dark mt-2 sm:col-span-2 sm:justify-self-start">Continue on WhatsApp <WhatsappLogo weight="light" size={20} /></button>
    </form>
  );
}

import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { Reveal, SplitText, Photo } from '@/components/Motion';
import EnquiryForm from '@/components/EnquiryForm';
import { brand } from '@/lib/brand';
export const metadata: Metadata = { title: 'Contact', description: 'Reserve your date with Elysian Event Management. Call or WhatsApp Al Sabith or Kunhava.' };
export default function Contact() {
  return (<>
    <PageHero title="Let us begin with" em="your story" text="Call, message on WhatsApp or send an enquiry. We will reply with care." img="/img/hdr-contact.webp" />
    <section className="section bg-ivory text-forest">
      <div className="wrap grid gap-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 className="d2"><SplitText text="Reserve your" em="date today" /></h2>
          <Reveal><p className="lede mb-14 mt-6 max-w-lg text-forest-ink/75">Submitting opens WhatsApp with your details filled in, ready to send.</p></Reveal>
          <EnquiryForm />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          {brand.contacts.map((c) => (
            <Reveal key={c.tel} className="border-t border-forest/25 pb-12 pt-6">
              <p className="label text-gold-dark">Speak with {c.name}</p>
              <a href={`tel:${c.tel}`} className="d3 mt-3 block transition duration-500 hover:text-gold-dark">{c.phone}</a>
              <a href={c.wa} target="_blank" rel="noopener" aria-label={`WhatsApp ${c.name}`} className="link mt-4">WhatsApp</a>
            </Reveal>
          ))}
          <Reveal className="border-t border-forest/25 pt-6"><p className="label text-gold-dark">Based in</p><p className="d3 mt-3">Malappuram, Kerala</p><a href={`https://${brand.site}`} className="link mt-4">{brand.site}</a></Reveal>
          <Photo src="/img/contact-roses.webp" alt="Vase of pink roses and baby's breath" className="mt-14 aspect-[4/5]" sizes="(max-width:1024px) 100vw, 33vw" />
        </aside>
      </div>
    </section>
  </>);
}

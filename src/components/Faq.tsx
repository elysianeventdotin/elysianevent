import { SplitText } from './Motion';
import JsonLd from './JsonLd';
import { faqLd, type Faq as Item } from '@/lib/faq';
export default function Faq({ items, title, em }: { items: Item[]; title: string; em: string }) {
  return (
    <section className="section text-ivory" id="questions">
      <JsonLd data={faqLd(items)} />
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <h2 className="d2 self-start lg:col-span-5"><SplitText text={title} em={em} /></h2>
        <div className="border-t border-ivory/15 lg:col-span-7">
          {items.map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="group border-b border-ivory/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition duration-500 hover:text-gold-light [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-light md:text-xl">{q}</h3>
                <span className="relative h-4 w-4 shrink-0 text-gold-light" aria-hidden="true"><i className="absolute inset-x-0 top-1/2 h-px bg-current" /><i className="absolute inset-y-0 left-1/2 w-px bg-current transition duration-500 group-open:rotate-90" /></span>
              </summary>
              <p className="max-w-2xl pb-8 leading-relaxed text-ivory/75">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

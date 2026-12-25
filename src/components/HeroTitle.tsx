/** Page-load title. Lines rise in sequence; `em` is the italic closing line. */
export default function HeroTitle({ lines, em, className = '', emClassName = '' }: { lines: string[]; em: string; className?: string; emClassName?: string }) {
  return (
    <h1 className={`d1 ${className}`}>
      {[...lines, em].map((l, i) => (
        <span key={l} className={`-mx-[.1em] -mb-[.22em] block overflow-hidden px-[.1em] pb-[.22em] ${i === lines.length ? emClassName : ''}`}>
          <span className={`rise ${i === lines.length ? 'italic text-gold-light' : ''}`} style={{ animationDelay: `${0.45 + i * 0.12}s` }}>{l}</span>{' '}
        </span>
      ))}
    </h1>
  );
}

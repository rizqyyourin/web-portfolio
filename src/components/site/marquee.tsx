import { marqueeRows } from '@/lib/site';

export function Marquee() {
  return (
    <section aria-label="Technologies I work with" className="marquee overflow-hidden border-y border-line py-5 whitespace-nowrap">
      <ul className="sr-only">{marqueeRows.flat().map(item => <li key={item}>{item}</li>)}</ul>
      {marqueeRows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          aria-hidden="true"
          data-reverse={rowIndex % 2 === 1 ? '' : undefined}
          className={`marquee-track flex font-display text-[clamp(28px,3.2vw,40px)] font-semibold tracking-[-0.03em] ${rowIndex ? 'mt-2 text-faint' : ''}`}
        >
          {[...row, ...row].map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-11 pr-11">
              {item}
              <span className={`text-2xl ${rowIndex ? '' : 'text-accent'}`}>✦</span>
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

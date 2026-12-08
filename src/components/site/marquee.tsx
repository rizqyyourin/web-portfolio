import { marqueeRows } from '@/lib/site';

export function Marquee() {
  return (
    <section aria-label="Technologies I work with" className="marquee overflow-hidden border-y border-line py-4 whitespace-nowrap md:py-5">
      <ul className="sr-only">{marqueeRows.flat().map(item => <li key={item}>{item}</li>)}</ul>
      {marqueeRows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          aria-hidden="true"
          data-reverse={rowIndex % 2 === 1 ? '' : undefined}
          className={`marquee-track flex font-display text-[clamp(26px,3.2vw,40px)] font-semibold tracking-[-0.03em] ${rowIndex ? 'mt-1.5 text-faint md:mt-2' : ''}`}
        >
          {[...row, ...row].map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-6 pr-6 md:gap-11 md:pr-11">
              {item}
              <span className={`text-base md:text-2xl ${rowIndex ? '' : 'text-accent'}`}>✦</span>
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { work } from '@/lib/site';
import { MediaImage } from './media';
import { Reveal, SectionTitle } from './reveal';
import { Swipe } from './swipe';

// Real projects come first; the remaining slots stay as wireframes (a shimmer) until more
// case studies are written up.
const TOTAL_SLOTS = 3;
const CARD = 'grid h-full grid-cols-1 overflow-hidden rounded-3xl md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] border border-line bg-surface shadow-[0_-12px_40px_rgb(0_0_0/0.04)]';

/** Small browser window holding a screenshot, or a shimmer when there is none yet. */
function BrowserFrame({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex aspect-[16/10] w-[78%] max-w-[440px] md:w-[82%] flex-col overflow-hidden rounded-2xl bg-card shadow-[0_24px_60px_rgb(0_0_0/0.12)] transition-transform duration-500 group-hover:-translate-y-1">
      <div className="flex gap-1.5 border-b border-line px-3 py-2.5">{[0, 1, 2].map(dot => <span key={dot} className="size-2 rounded-full bg-skeleton" />)}</div>
      {children ?? <div className="skeleton flex-1" />}
    </div>
  );
}

export function Work() {
  const placeholders = Array.from({ length: Math.max(0, TOTAL_SLOTS - work.length) }, (_, i) => String(work.length + i + 1).padStart(2, '0'));
  return (
    <section id="work" aria-labelledby="work-title" className="pt-16 md:pt-28 md:pb-10">
      <div className="mb-5 md:mb-12"><SectionTitle id="work-title">Selected work</SectionTitle></div>
      <Swipe className="md:flex md:flex-col md:gap-4">
        {work.map((item, index) => {
          const slot = String(index + 1).padStart(2, '0');
          return (
            <Reveal key={item.url} delay={index * 0.05} className="md:sticky" style={{ top: 96 + index * 16 }}>
              <article aria-labelledby={`work-${slot}`} className={`group relative ${CARD}`}>
                <div className="flex flex-col justify-between gap-4 p-5 md:min-h-[300px] md:gap-10 md:p-10">
                  <div className="flex justify-between gap-3"><span className="label text-muted">{slot} / {item.kind}</span><span className="label text-muted max-md:hidden">{new URL(item.url).host}</span></div>
                  <div className="flex flex-col gap-2 md:gap-3">
                    <h3 id={`work-${slot}`} className="font-display text-[26px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[40px]">
                      {/* Stretched link: the whole card is clickable. */}
                      <a href={item.url} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent">
                        {item.title}
                      </a>
                    </h3>
                    <p className="max-w-[46ch] text-sm text-muted md:text-base">{item.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-1.5 md:gap-2" aria-label="Built with">
                      {item.tags.map(tag => <li key={tag} className="rounded-full bg-chip px-3 py-1 text-xs font-medium md:text-sm">{tag}</li>)}
                    </ul>
                    <span aria-hidden="true" className="label inline-flex items-center gap-1 text-muted transition-colors group-hover:text-ink">
                      Visit site <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
                <div className="order-first grid h-[190px] place-items-center bg-skeleton/60 p-6 md:order-none md:h-auto md:min-h-[300px] md:p-8">
                  <BrowserFrame>
                    <div className="relative flex-1">
                      <MediaImage src={item.image} alt={item.imageAlt} fill sizes="(max-width: 1000px) 80vw, 440px" className="object-cover object-top" fallbackLabel={item.title} />
                    </div>
                  </BrowserFrame>
                </div>
              </article>
            </Reveal>
          );
        })}
        {placeholders.map((slot, i) => {
          const index = work.length + i;
          return (
            <Reveal key={slot} delay={index * 0.05} className="md:sticky" style={{ top: 96 + index * 16 }}>
              <article aria-label={`Case study ${slot}, coming soon`} className={CARD}>
                <div className="flex flex-col justify-between gap-4 p-5 md:min-h-[300px] md:gap-10 md:p-10">
                  <div className="flex justify-between"><span className="label text-muted">{slot} / Case study</span><span className="label text-muted">Coming soon</span></div>
                  <div aria-hidden="true" className="flex flex-col gap-3">
                    <span className="skeleton h-6 w-4/5 rounded-lg md:h-10 md:rounded-xl" />
                    <span className="skeleton h-2.5 w-2/5 rounded-full md:h-4" />
                    <span className="skeleton h-2.5 w-3/5 rounded-full md:h-4" />
                  </div>
                  <div aria-hidden="true" className="flex gap-2">
                    {[56, 72, 64].map(width => <span key={width} className="skeleton h-6 rounded-full md:h-7" style={{ width }} />)}
                  </div>
                </div>
                <div aria-hidden="true" className="order-first grid h-[190px] place-items-center bg-skeleton/60 p-6 md:order-none md:h-auto md:min-h-[300px] md:p-8">
                  <BrowserFrame />
                </div>
              </article>
            </Reveal>
          );
        })}
      </Swipe>
    </section>
  );
}

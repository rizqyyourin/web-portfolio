import { Reveal, SectionTitle } from './reveal';
import { Swipe } from './swipe';

// Case studies are still being written, so the section ships as a wireframe: the layout is in
// place and each card shows a shimmer until real projects replace it.
const SLOTS = ['01', '02', '03'];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-16 md:pt-28 md:pb-10">
      <div className="mb-5 md:mb-12"><SectionTitle id="work-title">Selected work</SectionTitle></div>
      <Swipe className="md:flex md:flex-col md:gap-4">
        {SLOTS.map((slot, index) => (
          <Reveal key={slot} delay={index * 0.05} className="md:sticky" style={{ top: 96 + index * 16 }}>
            <article aria-label={`Case study ${slot}, coming soon`} className="grid h-full grid-cols-1 overflow-hidden rounded-3xl md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] border border-line bg-surface shadow-[0_-12px_40px_rgb(0_0_0/0.04)]">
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
                <div className="flex aspect-[16/10] w-[78%] max-w-[440px] md:w-[82%] flex-col overflow-hidden rounded-2xl bg-card shadow-[0_24px_60px_rgb(0_0_0/0.12)]">
                  <div className="flex gap-1.5 border-b border-line px-3 py-2.5">{[0, 1, 2].map(dot => <span key={dot} className="size-2 rounded-full bg-skeleton" />)}</div>
                  <div className="skeleton flex-1" />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </Swipe>
    </section>
  );
}

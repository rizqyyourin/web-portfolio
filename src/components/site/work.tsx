import { Reveal, SectionTitle } from './reveal';

// Case studies are still being written, so the section ships as a wireframe: the layout is in
// place and each card shows a shimmer until real projects replace it.
const SLOTS = ['01', '02', '03'];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-28 pb-10">
      <div className="mb-12"><SectionTitle id="work-title">Selected work</SectionTitle></div>
      <div className="flex flex-col gap-4">
        {SLOTS.map((slot, index) => (
          <Reveal key={slot} delay={index * 0.05} className="sticky" style={{ top: 96 + index * 16 }}>
            <article aria-label={`Case study ${slot}, coming soon`} className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_-12px_40px_rgb(0_0_0/0.04)]">
              <div className="flex min-h-[300px] flex-col justify-between gap-10 p-10">
                <div className="flex justify-between"><span className="label text-muted">{slot} / Case study</span><span className="label text-muted">Coming soon</span></div>
                <div aria-hidden="true" className="flex flex-col gap-3">
                  <span className="skeleton h-10 w-4/5 rounded-xl" />
                  <span className="skeleton h-4 w-2/5 rounded-full" />
                  <span className="skeleton h-4 w-3/5 rounded-full" />
                </div>
                <div aria-hidden="true" className="flex gap-2">
                  {[56, 72, 64].map(width => <span key={width} className="skeleton h-7 rounded-full" style={{ width }} />)}
                </div>
              </div>
              <div aria-hidden="true" className="grid min-h-[300px] place-items-center bg-skeleton/60 p-8">
                <div className="flex aspect-[16/10] w-[82%] max-w-[440px] flex-col overflow-hidden rounded-2xl bg-card shadow-[0_24px_60px_rgb(0_0_0/0.12)]">
                  <div className="flex gap-1.5 border-b border-line px-3 py-2.5">{[0, 1, 2].map(dot => <span key={dot} className="size-2 rounded-full bg-skeleton" />)}</div>
                  <div className="skeleton flex-1" />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

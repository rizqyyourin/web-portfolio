import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { experience, RESUME_URL } from '@/lib/site';
import { Reveal, SectionTitle } from './reveal';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-16 md:pt-24 md:pb-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-6 md:mb-8">
        <SectionTitle id="experience-title">Experience</SectionTitle>
        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="label group inline-flex items-center gap-1.5 text-muted hover:text-ink">
          <span className="max-md:hidden">Full detail in my</span> CV <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <ol className="border-t border-line">
        {experience.map((item, index) => {
          const external = item.href.startsWith('http') || item.href.endsWith('.pdf');
          return (
            <li key={`${item.company}-${item.period}`} className="experience-item border-b border-line">
              <Reveal delay={index * 0.04} y={16}>
                <a
                  href={item.href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group relative grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1 overflow-hidden py-[18px] md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] md:items-center md:gap-4 md:px-5 md:py-8"
                >
                  <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  <span className="relative font-display text-2xl leading-[1.1] font-semibold md:text-[32px] md:leading-normal tracking-[-0.03em] transition-colors duration-500 group-hover:text-canvas">
                    <span className="roll"><span>{item.company}</span><span aria-hidden="true">{item.company}</span></span>
                  </span>
                  <span className="relative text-sm leading-[1.45] transition-colors duration-500 group-hover:text-canvas max-md:order-2 max-md:col-span-2 md:text-base md:leading-normal">
                    {item.role}<br className="max-md:hidden" /><span className="opacity-65"><span className="md:hidden"> · </span>{item.detail}</span>
                  </span>
                  <span className="label relative text-right whitespace-nowrap max-md:order-1 max-md:text-[10.5px] transition-colors duration-500 group-hover:text-canvas">{item.period}</span>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

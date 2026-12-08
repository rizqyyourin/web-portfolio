import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { experience, RESUME_URL } from '@/lib/site';
import { Reveal, SectionTitle } from './reveal';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-24 pb-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <SectionTitle id="experience-title">Experience</SectionTitle>
        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="label group inline-flex items-center gap-1.5 text-muted hover:text-ink">
          Full detail in my CV <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                  className="group relative grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] items-center gap-4 overflow-hidden px-5 py-8"
                >
                  <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  <span className="relative font-display text-[32px] font-semibold tracking-[-0.03em] transition-colors duration-500 group-hover:text-canvas">
                    <span className="roll"><span>{item.company}</span><span aria-hidden="true">{item.company}</span></span>
                  </span>
                  <span className="relative text-base transition-colors duration-500 group-hover:text-canvas">
                    {item.role}<br /><span className="opacity-65">{item.detail}</span>
                  </span>
                  <span className="label relative text-right transition-colors duration-500 group-hover:text-canvas">{item.period}</span>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

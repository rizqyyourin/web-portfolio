import type { ComponentType } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { SiDocker, SiGo, SiKubernetes, SiLaravel, SiMysql, SiNextdotjs, SiNodedotjs, SiNuxt, SiPhp, SiPostgresql, SiReact, SiRedis, SiTypescript, SiVuedotjs } from '@icons-pack/react-simple-icons';
import { githubContributions } from '@/lib/github';
import { GITHUB_URL, stackGroups, threadQuotes, THREADS_URL } from '@/lib/site';
import { Reveal, SectionTitle } from './reveal';
import { Swipe } from './swipe';
import { ThreadsCard } from './threads-card';

const DAY_MS = 86_400_000;
const WEEKS = 26;

const techIcons: Record<string, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  'Next.js': SiNextdotjs, React: SiReact, Nuxt: SiNuxt, Vue: SiVuedotjs, TypeScript: SiTypescript,
  Go: SiGo, Laravel: SiLaravel, 'Node.js': SiNodedotjs, PHP: SiPhp,
  PostgreSQL: SiPostgresql, MySQL: SiMysql, Redis: SiRedis, Docker: SiDocker, Kubernetes: SiKubernetes,
};

// The last half year of the build-time GitHub snapshot, one column per week, ending on the
// week the snapshot was taken. The snapshot is baked at build, so server and client agree.
function recentWeeks() {
  const end = Date.parse(`${githubContributions.syncedAt.slice(0, 10)}T00:00:00Z`);
  const lastSaturday = end + (6 - new Date(end).getUTCDay()) * DAY_MS;
  const start = lastSaturday - (WEEKS * 7 - 1) * DAY_MS;
  const days: { key: string; level: number; future: boolean }[] = [];
  for (let time = start; time <= lastSaturday; time += DAY_MS) {
    const key = new Date(time).toISOString().slice(0, 10);
    days.push({ key, level: githubContributions.calendar[key] ?? 0, future: time > end });
  }
  return days;
}

const LEVEL_OPACITY = [0, 0.3, 0.55, 0.8, 1];

export function Building() {
  const days = recentWeeks();
  const activeDays = days.filter(day => day.level > 0).length;
  return (
    <section id="progress" aria-labelledby="progress-title" className="pt-16 md:pt-24 md:pb-10">
      <div className="mb-5 md:mb-10"><SectionTitle id="progress-title" muted="in public.">Building</SectionTitle></div>
      <Swipe className="max-md:items-start md:grid md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] md:gap-3">
        <Reveal className="flex flex-col gap-5 rounded-3xl bg-inverse p-[22px] text-inverse-ink md:p-8 transition-transform duration-500 hover:-translate-y-1">
          <div className="flex justify-between">
            <span className="label text-inverse-muted">GitHub · {githubContributions.year}</span>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="label group inline-flex items-center gap-1 text-inverse-muted hover:text-inverse-ink">
              Profile <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <p className="font-display text-5xl font-bold md:text-[56px] leading-none tracking-[-0.04em]">
            {githubContributions.contributions} <span className="font-sans text-lg font-medium tracking-normal text-inverse-muted">contributions</span>
          </p>
          <div
            role="img"
            aria-label={`GitHub activity over the last ${WEEKS} weeks: ${activeDays} active days`}
            className="mt-auto grid grid-flow-col grid-rows-7 gap-[3px]"
          >
            {days.map(day => (
              <span
                key={day.key}
                className="aspect-square rounded-[3px]"
                style={{
                  background: day.level ? `color-mix(in oklab, var(--accent) ${LEVEL_OPACITY[day.level] * 100}%, var(--inverse))` : 'var(--inverse-line)',
                  opacity: day.future ? 0 : 1,
                }}
              />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-5 rounded-3xl bg-card p-[22px] transition-transform md:p-8 duration-500 hover:-translate-y-1">
          <span className="label text-muted">Tech stack</span>
          <div className="flex flex-col gap-4">
            {stackGroups.map(group => (
              <div key={group.title}>
                <p className="label mb-2 text-[10px] text-faint">{group.title}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map(item => {
                    const Icon = techIcons[item];
                    return (
                      <li key={item} className="inline-flex items-center gap-1.5 rounded-full bg-chip py-1.5 pr-3 pl-2 text-[13px]">
                        {Icon && <Icon size={14} aria-hidden />}
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16} className="h-full">
          <ThreadsCard quotes={threadQuotes} profileUrl={THREADS_URL} />
        </Reveal>
      </Swipe>
    </section>
  );
}

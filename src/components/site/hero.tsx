import type { CSSProperties } from 'react';
import { DownloadSimple, PaperPlaneTilt } from '@phosphor-icons/react/dist/ssr';
import { LINKEDIN_URL, RESUME_URL } from '@/lib/site';
import { MediaImage } from './media';

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;

const HEADLINE = [
  { word: 'I', accent: false }, { word: 'build', accent: false }, { word: 'fast,', accent: false },
  { word: 'solid', accent: true }, { word: 'web', accent: false }, { word: 'apps.', accent: false },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="intro-title" tabIndex={-1} className="flex flex-wrap items-stretch gap-5 pt-24 pb-3 md:gap-10 md:pt-32 md:pb-12 lg:gap-14 lg:pt-36">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-between gap-5 md:gap-10">
        <h1 id="intro-title" className="font-display text-[clamp(50px,6.6vw,96px)] max-md:leading-[0.95] font-bold leading-[0.96] tracking-[-0.045em]">
          <span className="sr-only">Ahmad Rizqy Yourin, fullstack developer. </span>
          {HEADLINE.map(({ word, accent }, index) => (
            <span key={word} aria-hidden="true">
              <span className={`word-in ${accent ? 'text-accent' : ''}`} style={delay(0.1 + index * 0.07)}>{word}</span>
              {index < HEADLINE.length - 1 ? ' ' : null}
            </span>
          ))}
        </h1>
        <div className="flex flex-col items-stretch gap-5 md:items-start md:gap-8">
          <p className="rise-in max-w-[540px] text-base leading-[1.55] md:text-[19px] text-ink-soft" style={delay(0.55)}>
            I&apos;m <strong className="font-semibold text-ink">Ahmad Rizqy Yourin</strong>, a fullstack developer in Jakarta. I design the database, build the API and polish the interface, so the whole product feels like one piece.<span className="max-md:hidden"> Over the past year I&apos;ve shipped multi-tenant platforms and internal tools across monoliths and microservices.</span>
          </p>
          <div className="rise-in grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-3" style={delay(0.7)}>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="press group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-4 text-[15px] font-semibold text-accent-ink md:gap-2.5 md:px-6 md:text-base">
              <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="roll"><span>Let&apos;s connect</span><span aria-hidden="true">Let&apos;s connect</span></span>
            </a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="press group inline-flex items-center justify-center gap-2 rounded-full border border-line px-4 py-4 text-[15px] font-semibold hover:bg-ink/5 md:gap-2.5 md:px-6 md:text-base">
              <DownloadSimple size={18} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
              <span className="roll"><span>View CV</span><span aria-hidden="true">View CV</span></span>
            </a>
          </div>
        </div>
      </div>
      <div className="photo-in relative order-first flex h-[240px] max-w-[640px] flex-[1_1_480px] overflow-hidden rounded-3xl bg-skeleton md:order-none md:h-auto md:min-h-[420px] md:rounded-[32px]" style={delay(0.2)}>
        <MediaImage
          src="/images/profile.webp"
          alt="Ahmad Rizqy Yourin"
          fill
          priority
          sizes="(max-width: 1100px) 100vw, 640px"
          className="profile-photo object-cover object-center md:object-[50%_30%]"
          fallbackLabel="Ahmad Rizqy Yourin"
        />
      </div>
    </section>
  );
}

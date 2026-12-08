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
    <section id="top" aria-labelledby="intro-title" tabIndex={-1} className="flex flex-wrap items-stretch gap-10 pt-32 pb-12 lg:gap-14 lg:pt-36">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-between gap-10">
        <h1 id="intro-title" className="font-display text-[clamp(52px,6.6vw,96px)] font-bold leading-[0.96] tracking-[-0.045em]">
          <span className="sr-only">Ahmad Rizqy Yourin, fullstack developer. </span>
          {HEADLINE.map(({ word, accent }, index) => (
            <span key={word} aria-hidden="true">
              <span className={`word-in ${accent ? 'text-accent' : ''}`} style={delay(0.1 + index * 0.07)}>{word}</span>
              {index < HEADLINE.length - 1 ? ' ' : null}
            </span>
          ))}
        </h1>
        <div className="flex flex-col items-start gap-8">
          <p className="rise-in max-w-[540px] text-[19px] leading-[1.55] text-ink-soft" style={delay(0.55)}>
            I&apos;m <strong className="font-semibold text-ink">Ahmad Rizqy Yourin</strong>, a fullstack developer in Jakarta. I design the database, build the API and polish the interface, so the whole product feels like one piece. Over the past year I&apos;ve shipped multi-tenant platforms and internal tools across monoliths and microservices.
          </p>
          <div className="rise-in flex flex-wrap gap-3" style={delay(0.7)}>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="press group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-4 font-semibold text-accent-ink">
              <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="roll"><span>Let&apos;s connect</span><span aria-hidden="true">Let&apos;s connect</span></span>
            </a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="press group inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-4 font-semibold hover:bg-ink/5">
              <DownloadSimple size={18} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
              <span className="roll"><span>View CV</span><span aria-hidden="true">View CV</span></span>
            </a>
          </div>
        </div>
      </div>
      <div className="photo-in relative flex min-h-[420px] max-w-[640px] flex-[1_1_480px] overflow-hidden rounded-[32px] bg-skeleton" style={delay(0.2)}>
        <MediaImage
          src="/images/profile.webp"
          alt="Ahmad Rizqy Yourin"
          fill
          priority
          sizes="(max-width: 1100px) 100vw, 640px"
          className="profile-photo object-cover object-[50%_30%]"
          fallbackLabel="Ahmad Rizqy Yourin"
        />
      </div>
    </section>
  );
}

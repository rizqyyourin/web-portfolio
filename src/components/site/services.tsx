'use client';

import { useState } from 'react';
import { ArrowUpRight, Play } from '@phosphor-icons/react';
import { service } from '@/lib/site';
import { MediaImage } from './media';
import { Reveal, SectionTitle } from './reveal';

export function Services() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="services" aria-labelledby="services-title" className="pt-16 md:pt-24 md:pb-10">
      <div className="mb-5 md:mb-10"><SectionTitle id="services-title" muted="for your next build.">Hire me</SectionTitle></div>
      <Reveal>
        <article className="service-card grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] overflow-hidden rounded-3xl bg-card transition-transform duration-500 hover:-translate-y-1">
          <div className="relative h-[220px] bg-skeleton md:h-auto md:min-h-[340px]">
            {playing ? (
              <iframe
                className="absolute inset-0 size-full border-0"
                src={`https://www.youtube-nocookie.com/embed/${service.video}?autoplay=1&rel=0`}
                title="AI chatbot demo video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <>
                <MediaImage src={service.image} alt={service.imageAlt} fill sizes="(max-width: 1000px) 100vw, 640px" className="object-cover object-[62%_50%] md:object-center" fallbackLabel="Preview unavailable" />
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play the AI chatbot demo video"
                  className="press pulse-ring absolute top-1/2 left-1/2 grid size-[60px] -translate-x-1/2 md:size-[76px] -translate-y-1/2 place-items-center rounded-full bg-accent text-accent-ink shadow-[0_16px_40px_rgb(0_0_0/0.25)] transition-transform hover:scale-105"
                >
                  <Play size={24} weight="fill" className="ml-1" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          <div className="flex flex-col gap-4 px-5 py-6 md:gap-5 md:p-10">
            <h3 className="font-display text-[30px] font-bold leading-[1.02] tracking-[-0.035em] md:text-[40px] md:tracking-[-0.04em]">{service.name}</h3>
            <p className="text-[15px] leading-[1.55] text-ink-soft md:text-base">{service.description}</p>
            <ul className="flex flex-wrap gap-1.5 md:gap-2">
              {service.features.map(feature => <li key={feature} className="rounded-full bg-chip px-[11px] py-[7px] text-[12.5px] md:px-3 md:py-2 md:text-[13px]">{feature}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 md:pt-5">
              <div>
                <span className="label text-muted">From </span><s className="text-sm text-faint">{service.originalPrice}</s>
                <p className="font-display text-[30px] font-bold tracking-[-0.03em] md:text-[34px]">{service.price}</p>
              </div>
              <a href={service.url} target="_blank" rel="noreferrer" className="press group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 font-semibold text-canvas max-md:w-full md:py-3.5">
                <span className="roll"><span>Order on Fastwork</span><span aria-hidden="true">Order on Fastwork</span></span>
                <ArrowUpRight size={16} weight="bold" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

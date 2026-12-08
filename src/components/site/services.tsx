'use client';

import { useState } from 'react';
import { ArrowUpRight, Play } from '@phosphor-icons/react';
import { service } from '@/lib/site';
import { MediaImage } from './media';
import { Reveal, SectionTitle } from './reveal';

export function Services() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="services" aria-labelledby="services-title" className="pt-24 pb-10">
      <div className="mb-10"><SectionTitle id="services-title" muted="for your next build.">Hire me</SectionTitle></div>
      <Reveal>
        <article className="service-card grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] overflow-hidden rounded-3xl bg-card transition-transform duration-500 hover:-translate-y-1">
          <div className="relative min-h-[340px] bg-skeleton">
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
                <MediaImage src={service.image} alt={service.imageAlt} fill sizes="(max-width: 1000px) 100vw, 640px" className="object-cover" fallbackLabel="Preview unavailable" />
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play the AI chatbot demo video"
                  className="press pulse-ring absolute top-1/2 left-1/2 grid size-[76px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-accent-ink shadow-[0_16px_40px_rgb(0_0_0/0.25)] transition-transform hover:scale-105"
                >
                  <Play size={26} weight="fill" className="ml-1" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          <div className="flex flex-col gap-5 p-10">
            <h3 className="font-display text-[40px] font-bold leading-[1.02] tracking-[-0.04em]">{service.name}</h3>
            <p className="leading-[1.55] text-ink-soft">{service.description}</p>
            <ul className="flex flex-wrap gap-2">
              {service.features.map(feature => <li key={feature} className="rounded-full bg-chip px-3 py-2 text-[13px]">{feature}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <span className="label text-muted">From </span><s className="text-sm text-faint">{service.originalPrice}</s>
                <p className="font-display text-[34px] font-bold tracking-[-0.03em]">{service.price}</p>
              </div>
              <a href={service.url} target="_blank" rel="noreferrer" className="press group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 font-semibold text-canvas">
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

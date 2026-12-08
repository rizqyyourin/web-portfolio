'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ThreadsLogo } from '@phosphor-icons/react';
import Image from 'next/image';

type Quote = { text: string; date: string; url: string };

const INTERVAL = 4200;

/** Cycles through a few Threads posts: the old line blurs out upward, the next one rises in. */
export function ThreadsCard({ quotes, profileUrl }: { quotes: Quote[]; profileUrl: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const timer = useRef<number | undefined>(undefined);

  const restart = useCallback(() => {
    window.clearInterval(timer.current);
    if (reduce) return;
    timer.current = window.setInterval(() => setIndex(current => (current + 1) % quotes.length), INTERVAL);
  }, [quotes.length, reduce]);

  useEffect(() => {
    if (paused) {
      window.clearInterval(timer.current);
      return;
    }
    restart();
    return () => window.clearInterval(timer.current);
  }, [paused, restart]);

  const quote = quotes[index];

  return (
    <article
      className="flex h-full flex-col gap-5 rounded-3xl bg-accent p-[22px] text-accent-ink md:p-8 transition-transform duration-500 hover:-translate-y-1"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center gap-2.5">
        <Image src="/images/profile.webp" alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
        <span className="text-sm font-semibold">@rizqyyourin</span>
        <ThreadsLogo size={18} className="ml-auto" aria-label="Threads" />
      </div>
      <div className="relative min-h-[110px] md:min-h-[124px]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.a
            key={quote.url}
            href={quote.url}
            target="_blank"
            rel="noreferrer"
            initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduce ? undefined : { opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="block font-display text-[23px] font-semibold md:text-[26px] leading-[1.15] tracking-[-0.02em]"
          >
            {quote.text}
          </motion.a>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-1.5">
        {quotes.map((item, dot) => (
          <button
            key={item.url}
            type="button"
            aria-label={`Show post ${dot + 1}`}
            aria-current={dot === index}
            onClick={() => { setIndex(dot); restart(); }}
            className="h-1.5 rounded-full bg-current transition-all duration-500"
            style={{ width: dot === index ? 22 : 6, opacity: dot === index ? 1 : 0.45 }}
          />
        ))}
        <span className="label ml-auto opacity-85">{quote.date}</span>
      </div>
      <a href={profileUrl} target="_blank" rel="noreferrer" className="group mt-auto inline-flex items-center gap-2 text-sm font-semibold">
        More on Threads <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" />
      </a>
    </article>
  );
}

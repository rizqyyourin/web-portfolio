'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, { duration: 1.2, ease: [0.22, 1, 0.36, 1], onUpdate: latest => setValue(Math.round(latest)) });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}

type Stat = { value: number; suffix?: string; label: [string, string]; featured?: boolean };

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section aria-label="Quick facts" className="grid grid-cols-3 gap-1.5 pt-4 pb-10 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:gap-2 md:pt-0 md:pb-14">
      {stats.map(stat => (
        <div
          key={stat.label.join(' ')}
          className={cn('rise-in flex flex-col items-start gap-2 rounded-2xl px-3 py-3.5 md:flex-row md:items-center md:gap-3.5 md:px-5 md:py-4', stat.featured ? 'bg-inverse text-inverse-ink' : 'bg-surface')}
          style={{ animationDelay: '0.85s' }}
        >
          <p className="font-display text-[30px] font-bold md:text-[40px] leading-none tracking-[-0.04em]">
            <Counter to={stat.value} />
            {stat.suffix && <span className={stat.featured ? 'text-accent' : undefined}>{stat.suffix}</span>}
          </p>
          <p className={cn('label text-[9.5px] leading-[1.35] md:text-[11px] md:leading-[1.4]', stat.featured ? 'text-inverse-muted' : 'text-muted')}>
            {stat.label[0]}<br />{stat.label[1]}
          </p>
        </div>
      ))}
    </section>
  );
}

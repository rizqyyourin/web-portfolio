'use client';

import { Children, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Below the md breakpoint its children become a sideways, snap-scrolling row with dots that
 *  follow the swipe; from md up it is a plain wrapper and `className` sets the layout. */
export function Swipe({ children, className }: { children: ReactNode; className?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  const onScroll = () => {
    const el = row.current;
    const [first, second] = Array.from(el?.children ?? []) as HTMLElement[];
    if (!el || !first) return;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setActive(atEnd ? count - 1 : Math.round(el.scrollLeft / step));
  };

  return (
    <>
      <div
        ref={row}
        onScroll={onScroll}
        className={cn(
          'no-scrollbar max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-2.5 max-md:overflow-x-auto max-md:scroll-px-5 max-md:px-5 max-md:[&>*]:shrink-0 max-md:[&>*]:basis-[300px] max-md:[&>*]:snap-start',
          className,
        )}
      >
        {children}
      </div>
      <div aria-hidden="true" className="mt-4 flex justify-center gap-1.5 md:hidden">
        {Array.from({ length: count }, (_, dot) => (
          <span key={dot} className="h-1.5 rounded-full bg-ink transition-all duration-300" style={{ width: dot === active ? 22 : 6, opacity: dot === active ? 1 : 0.25 }} />
        ))}
      </div>
    </>
  );
}

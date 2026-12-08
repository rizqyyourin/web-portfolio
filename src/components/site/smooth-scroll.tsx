'use client';

import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

/** Lenis smooth scrolling for the whole page; skipped for visitors who prefer less motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -88 } }}>{children}</ReactLenis>;
}

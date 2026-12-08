'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Fragment, type ComponentProps } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = ComponentProps<typeof motion.div> & { delay?: number; y?: number };

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ delay = 0, y = 28, children, ...props }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal=""
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Section heading whose words rise in one after another. The observer sits on the heading
 *  itself: each word starts clipped by its own mask, so observing the words would never fire. */
export function SectionTitle({ children, muted, id }: { children: string; muted?: string; id?: string }) {
  const reduce = useReducedMotion();
  const all = [
    ...children.split(' ').map(word => ({ word, muted: false })),
    ...(muted ? muted.split(' ') : []).map(word => ({ word, muted: true })),
  ];
  return (
    <motion.h2
      id={id}
      initial={reduce ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ staggerChildren: 0.06 }}
      className="font-display text-[clamp(44px,6vw,84px)] font-bold leading-[0.95] tracking-[-0.045em]"
    >
      {all.map(({ word, muted: isMuted }, index) => (
        <Fragment key={`${word}-${index}`}>
        <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            data-reveal=""
            className={`inline-block ${isMuted ? 'text-faint' : ''}`}
            variants={{ hidden: { y: '105%' }, shown: { y: '0%', transition: { duration: 0.7, ease: EASE } } }}
          >
            {word}
          </motion.span>
        </span>
        {index < all.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.h2>
  );
}

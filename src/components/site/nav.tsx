'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DownloadSimple, List, X } from '@phosphor-icons/react';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { navLinks, RESUME_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Floating pill navigation: turns solid once the page scrolls, and a sliding pill marks the
 *  section currently in view. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map(link => document.getElementById(link.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-4 sm:top-4">
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto fixed inset-0 flex flex-col bg-inverse px-5 pt-28 pb-8 text-inverse-ink sm:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={cn('border-b border-inverse-line px-1 py-4 font-display text-[44px] font-bold leading-none tracking-[-0.04em]', active === link.id && 'text-accent')}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="press mt-auto flex h-14 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-accent-ink">
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
              View CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <nav
        aria-label="Main navigation"
        className={cn(
          'pointer-events-auto relative flex items-center gap-1 rounded-full border py-1.5 pr-1.5 pl-5 transition-all duration-500 max-sm:w-full',
          open
            ? 'border-inverse-line bg-inverse text-inverse-ink'
            : scrolled
              ? 'border-line bg-[var(--nav)] shadow-[0_8px_30px_rgb(0_0_0/0.08)] backdrop-blur-xl'
              : 'border-transparent bg-transparent max-sm:border-line max-sm:bg-[var(--nav)] max-sm:backdrop-blur-xl',
        )}
      >
        <a href="#top" aria-label="Back to top" className="mr-3 font-display text-lg font-bold tracking-[-0.02em] max-sm:mr-auto">
          yourin<span className="text-accent">.</span>
        </a>
        <div className="hidden items-center gap-1 sm:flex">
          {navLinks.map(link => (
            <a key={link.id} href={`#${link.id}`} className="relative rounded-full px-3.5 py-2.5 text-sm font-medium">
              {active === link.id && (
                <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className={cn('relative transition-colors duration-300', active === link.id && 'text-canvas')}>{link.label}</span>
            </a>
          ))}
        </div>
        <AnimatedThemeToggler className={cn('ml-1 grid size-11 place-items-center rounded-full border sm:size-10', open ? 'border-inverse-line' : 'border-line')} />
        <button
          ref={menuButton}
          type="button"
          className={cn('ml-1 grid size-11 place-items-center rounded-full sm:hidden', open ? 'bg-inverse-ink text-inverse' : 'bg-ink text-canvas')}
          aria-label={`${open ? 'Close' : 'Open'} navigation menu`}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(value => !value)}
        >
          {open ? <X size={18} /> : <List size={18} />}
        </button>
      </nav>
    </header>
  );
}

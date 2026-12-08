import type { ComponentType } from 'react';
import { EnvelopeSimple, GithubLogo, InstagramLogo, LinkedinLogo, ThreadsLogo } from '@phosphor-icons/react/dist/ssr';
import { EMAIL_URL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, THREADS_URL } from '@/lib/site';
import { Reveal } from './reveal';

const socials: { label: string; href: string; icon: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>; primary?: boolean }[] = [
  { label: 'Email', href: EMAIL_URL, icon: EnvelopeSimple, primary: true },
  { label: 'LinkedIn profile', href: LINKEDIN_URL, icon: LinkedinLogo },
  { label: 'GitHub profile', href: GITHUB_URL, icon: GithubLogo },
  { label: 'Instagram profile', href: INSTAGRAM_URL, icon: InstagramLogo },
  { label: 'Threads profile', href: THREADS_URL, icon: ThreadsLogo },
];

export function Contact({ year }: { year: number }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-16 rounded-t-[32px] bg-inverse px-5 pt-14 pb-6 text-inverse-ink md:mt-24 md:rounded-t-[40px] md:px-8 md:pt-24 md:pb-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-8 md:gap-10">
          <Reveal>
            <p className="label mb-4 text-inverse-muted md:mb-6">Got a role or a project?</p>
            <h2 id="contact-title" className="font-display text-[clamp(46px,7vw,104px)] font-bold leading-[0.92] tracking-[-0.05em]">
              Let&apos;s build<br className="max-md:hidden" /> something <span className="text-accent">good.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-md:w-full">
            <nav aria-label="Contact and social links" className="grid grid-cols-5 gap-2 md:flex md:flex-wrap md:gap-3">
              {socials.map(({ label, href, icon: Icon, primary }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className={`press grid aspect-square place-items-center rounded-full md:size-[68px] transition-all duration-300 hover:-translate-y-1 ${primary ? 'bg-accent text-accent-ink' : 'border border-inverse-line hover:border-inverse-ink'}`}
                >
                  <Icon size={24} aria-hidden />
                </a>
              ))}
            </nav>
          </Reveal>
        </div>
        <footer className="mt-12 flex flex-wrap justify-between gap-3 border-t border-inverse-line pt-5 md:mt-24 md:gap-6 md:pt-7">
          <span className="label text-inverse-muted">© {year} Ahmad Rizqy Yourin</span>
          <span className="label text-inverse-muted">Jakarta · GMT+7</span>
        </footer>
      </div>
    </section>
  );
}

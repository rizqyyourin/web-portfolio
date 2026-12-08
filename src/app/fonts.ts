import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';

// next/font downloads these at build time and serves them from the Worker itself, so the
// browser never talks to Google. Bricolage carries the big expressive headlines, Inter the
// body copy and JetBrains Mono the small uppercase labels.
export const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--nf-display',
  display: 'swap',
  weight: ['500', '600', '700'],
});

export const sans = Inter({
  subsets: ['latin'],
  variable: '--nf-sans',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--nf-mono',
  display: 'swap',
  weight: ['400', '500'],
});

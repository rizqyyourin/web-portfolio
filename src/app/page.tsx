import { githubContributions } from '@/lib/github';
import { internshipCount } from '@/lib/site';
import { Building } from '@/components/site/building';
import { Contact } from '@/components/site/contact';
import { Experience } from '@/components/site/experience';
import { Hero } from '@/components/site/hero';
import { Marquee } from '@/components/site/marquee';
import { Nav } from '@/components/site/nav';
import { Services } from '@/components/site/services';
import { SmoothScroll } from '@/components/site/smooth-scroll';
import { Stats } from '@/components/site/stats';
import { Work } from '@/components/site/work';

export default function Home() {
  // Baked at build time, like the GitHub snapshot, so it refreshes on the next deploy.
  const year = new Date().getFullYear();
  return (
    <SmoothScroll>
      <a className="skip-link" href="#top">Skip to content</a>
      <Nav />
      <main>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Hero />
          <Stats
            stats={[
              { value: githubContributions.contributions, suffix: '+', label: ['GitHub contributions', `in ${githubContributions.year}`] },
              { value: internshipCount, label: ['Internships', 'shipped'] },
              { value: 1, suffix: '+', label: ['Years', 'fullstack'], featured: true },
            ]}
          />
        </div>
        <Marquee />
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Work />
          <Experience />
          <Services />
          <Building />
        </div>
      </main>
      <Contact year={year} />
    </SmoothScroll>
  );
}

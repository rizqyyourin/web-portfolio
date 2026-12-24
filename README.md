# Ahmad Rizqy Yourin — Portfolio

Personal portfolio for Ahmad Rizqy Yourin, a fullstack developer based in Jakarta: a big-type hero with the profile photo, a stat strip, a tech marquee, selected work, experience, a freelance service card for Fastwork, a "building in public" row (GitHub activity, tech stack, Threads posts) and a contact block. The previous design lives on the `legacy/v1` branch.

The site is a **Next.js static export** served as Cloudflare Workers static assets at [yourin.my.id](https://yourin.my.id).

## Run

```bash
bun install
bun dev
```

Open http://localhost:3000.

```bash
bun run build            # static export into out/
bun run lint
bun run test             # Playwright; needs `bunx playwright install chromium` once
bun run preview          # serve out/ through wrangler (Workers static assets)
bun run deploy           # build + wrangler deploy
bun run images:optimize  # rebuild public/images/*.webp from assets/source/*.png
bun run sync             # refresh both progress snapshots (freeCodeCamp and GitHub)
bun run freecodecamp:sync # refresh only src/lib/freecodecamp.ts
bun run github:sync      # refresh only src/lib/github.ts
```

## Deploy

`next.config.ts` sets `output: 'export'`, so `next build` writes a fully static site to `out/`. `wrangler.jsonc` publishes that directory as Workers static assets — there is no Worker script, so requests never execute code. Cloudflare bills static asset requests as free and unlimited, which is why this setup does not touch the Workers free-plan request quota.

Production deploys are manual: run `bun run deploy` from a machine where Wrangler is signed in (`bunx wrangler login`). It runs `bun run build` (which refreshes the progress snapshots first) and then `wrangler deploy`. The repository is not connected to Workers Builds and has no CI deploy, so merging to `main` publishes nothing on its own.

Worker name in the Cloudflare dashboard must stay `web-portfolio` to match `wrangler.jsonc`. Every deploy keeps its version in the dashboard, so a bad release can be rolled back there.

### Domain

`yourin.my.id` and `www.yourin.my.id` are Worker **custom domains**, declared in the `routes` array of `wrangler.jsonc`. Cloudflare creates and owns the matching DNS records, so those hostnames must not have hand-made A or CNAME records; an existing record makes the deploy fail with `already has externally managed DNS records`.

`routes` is authoritative: a deploy removes custom domains that are not listed, which is how a temporary staging hostname gets cleaned up. Add a hostname to `routes` to keep it.

A zone-level Single Redirect Rule sends `www` to the apex with a 301 while preserving the path and query string. `www` stays attached to the Worker as well, so the site still loads if that rule is ever removed.

Keep the following outside this project:

- `cafe`, `qpay`, and `ticketin` records, which still point at the VPS.
- The `google-site-verification` TXT records.

Rolling back means deleting both custom domains and adding `A` records for `yourin.my.id` and `www.yourin.my.id` pointing back at the origin.

## Sections

- **Hero** (`#top`) — headline, short intro, "Let's connect" (LinkedIn) and "View CV", with the profile photo on the right.
- **Quick facts** — GitHub contributions (from the snapshot), internships, years of fullstack work.
- **Marquee** — two rows of technologies moving in opposite directions.
- **Selected work** (`#work`) — Northwind Studio and Halcyon Capital (landings from the showroom repo, on their own subdomains), then a wireframe slot until the next case study (`work` in `src/lib/site.ts`).
- **Experience** (`#experience`) — newest-first rows: Outlier, Mercor, freelance, Solutif, Bintang Pelajar.
- **Services** (`#services`) — the Fastwork AI chatbot offer, with the demo video loaded only after Play.
- **Building in public** (`#progress`) — GitHub activity for the last 26 weeks, the grouped tech stack, and a card cycling through Threads posts.
- **Contact** (`#contact`) — email and social icon links, plus the footer.

## Behaviour

- The theme toggle switches light and dark, stores the choice under `portfolio-theme`, and reveals the new theme with a circular view transition. An inline script applies the stored theme before first paint.
- The nav pill turns solid after 80px of scroll and a sliding highlight follows the section in view. On mobile it collapses into a menu that closes on Escape and returns focus.
- Hero words enter with a CSS blur-and-rise, so they paint without JavaScript. Section titles, cards and rows reveal once on scroll with Motion; Lenis smooths scrolling. `prefers-reduced-motion` turns all of it off.
- Images show a shimmer while loading and a text fallback if they fail.

## Stack

Next.js App Router (static export), TypeScript, Bun, Tailwind CSS 4 with shadcn/ui conventions, Motion, Lenis, Phosphor Icons and simple-icons. Deployed with Wrangler to Cloudflare Workers static assets. The only third-party runtime request is the Cloudflare Web Analytics beacon; fonts and images are served from the Worker.

## Files

- `next.config.ts`: static export (`output: 'export'`) and `images.unoptimized`, because a static export has no image optimizer.
- `wrangler.jsonc`: Worker name and the `out/` assets directory, with `404-page` not-found handling.
- `src/app/page.tsx`: page composition. `src/components/site/*`: one component per section, plus `reveal.tsx` (scroll reveals), `smooth-scroll.tsx` (Lenis) and `media.tsx` (image with shimmer).
- `src/lib/site.ts`: links, experience, service, Threads quotes and stack content.
- `src/app/layout.tsx`: metadata, the canonical URL, the JSON-LD `@graph` (Person, WebSite, ProfilePage, Service), the self-hosted font class, and the Web Analytics beacon.
- `src/app/fonts.ts`: Bricolage Grotesque, Inter and JetBrains Mono through `next/font/google`, downloaded at build and self-hosted.
- `src/app/opengraph-image.tsx`: the 1200×630 social card, generated at build time into `out/opengraph-image` and referenced by `og:image` and `twitter:image`.
- `src/app/robots.ts`, `src/app/sitemap.ts`: generated `robots.txt` and `sitemap.xml`. `lastmod` comes from the newest progress snapshot, so it stops moving on deploys that change nothing.
- `src/app/globals.css`: window frame, light and dark variables, responsive sections, skeleton styles, and the hero's CSS entrance (so above-the-fold content paints without JavaScript).
- `public/_headers`: browser caching for `/_next/static/*`, `/images/*`, and the extensionless OG image, which needs an explicit `Content-Type`.
- `src/components/ui/animated-theme-toggler.tsx`: theme toggle.
- `src/components/ui/button.tsx`, `dialog.tsx`: shadcn/Radix primitives kept for reuse; nothing imports them yet.
- `src/lib/utils.ts`: class name helper.
- `scripts/optimize-images.mjs`: converts the source PNGs into the WebP files that ship.
- `scripts/lib/snapshot.mjs`: shared write-and-fallback plumbing for the snapshot scripts.
- `scripts/fetch-freecodecamp.mjs`, `scripts/fetch-github.mjs`: snapshot each profile; `bun run build` runs both before `next build`.
- `src/lib/freecodecamp.ts`, `src/lib/github.ts`: generated progress snapshots (summary number and per-day intensity) that the Progress cards render.
- `tests/portfolio.spec.ts`: Playwright coverage for layout, content, and reveals.
- `public/images`: the WebP profile photo and chatbot preview. `public/cv`: the CV PDF linked from the header and hero.
- `assets/source`: the full-resolution PNG originals. They stay out of `out/`, so they are never deployed.

## Content

The name, introduction, profile photo, chatbot preview, experience entries, and the CV PDF come from the owner's material. Selected work is a wireframe for now; the longer project write-ups and certification list from v1 live on the `legacy/v1` branch.

The footer year is baked into the HTML at build time, so it refreshes on the next deploy rather than in the browser.

The freeCodeCamp and GitHub progress snapshots work the same way: `bun run build` runs `bun run sync` first, which writes `src/lib/freecodecamp.ts` and `src/lib/github.ts`. Neither service can be read from the browser — the freeCodeCamp API is CORS-locked to `freecodecamp.org`, and GitHub's contribution calendar needs a token through GraphQL — so the site deliberately does not run a Worker to proxy them. The numbers refresh on the next deploy.

Visual direction follows the owner-supplied reference recorded in `DESIGN.md`: a quiet, spacious personal portfolio in a rounded macOS-inspired frame.

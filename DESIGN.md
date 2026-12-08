# Portfolio visual direction (v2)

Approved by the owner on December 8, 2026 from the redesign canvas. The previous macOS-window design is kept on the `legacy/v1` branch.

- Identity: big expressive type does the talking; the photo sits beside it, not inside a frame.
- Palette: warm neutral ground `#EAE9E5`, near-black ink `#0B0C0F`, one orange accent `#FF4D00`. A dark "inverse" block (featured stat, GitHub card, contact) anchors the page. Dark mode keeps the same relationships.
- Typography: Bricolage Grotesque for headlines (tight negative tracking), Inter for body, JetBrains Mono for small uppercase labels. All self-hosted through `next/font`.
- Composition: floating pill nav; two-column hero (headline, intro and actions left, photo right, top and bottom aligned); a compact stat strip; a two-row tech marquee; Selected work (wireframe until case studies exist); Experience as large rows; the Fastwork service card; "Building in public" (GitHub, tech stack, rotating Threads posts); a dark contact block with icon links.
- Copy: less is more. No status pills or badges, icon-first buttons with short labels ("Let's connect", "View CV").
- Shape: pill buttons, 16–32px radii, soft surface fills, thin lines, generous whitespace.
- Motion: calm but constant. Hero words blur and rise in (CSS, so it paints before hydration); section titles rise word by word; cards reveal on scroll; stat counters tick up; the marquee loops and pauses on hover; experience rows fill and roll their label on hover; the Threads card cycles posts; Lenis smooths scrolling; the theme toggle keeps its circular view-transition reveal. Everything respects `prefers-reduced-motion`.

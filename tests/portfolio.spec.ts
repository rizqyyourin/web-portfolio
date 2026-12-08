import { test, expect } from '@playwright/test';

test('favicon and apple touch icon are declared and served', async ({ page }) => {
  const html = await (await page.request.get('/')).text();
  const iconHref = html.match(/<link rel="icon" href="([^"]+)"/)?.[1];
  const appleHref = html.match(/<link rel="apple-touch-icon" href="([^"]+)"/)?.[1];
  expect(iconHref).toBeTruthy();
  expect(appleHref).toBeTruthy();

  for (const href of [iconHref!, appleHref!]) {
    const response = await page.request.get(href);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});

test('robots.txt and sitemap.xml are served for crawlers', async ({ page }) => {
  const robots = await page.request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain('Sitemap: https://yourin.my.id/sitemap.xml');

  const sitemap = await page.request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain('<loc>https://yourin.my.id</loc>');
});

test('the Web Analytics beacon is served in the page HTML', async ({ page }) => {
  const html = await (await page.request.get('/')).text();
  expect(html).toContain('static.cloudflareinsights.com/beacon.min.js');
  expect(html).toContain('9d7b9b3c3fed4a20b79c90746e7829bc');
});

test('fonts are self-hosted and the display face is applied to headings', async ({ page }) => {
  const requested: string[] = [];
  page.on('request', request => requested.push(request.url()));
  await page.goto('/', { waitUntil: 'networkidle' });
  const family = await page.locator('h1').evaluate(element => getComputedStyle(element).fontFamily.toLowerCase());
  expect(family).toContain('bricolage');
  expect(requested.some(url => url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com'))).toBe(false);
  expect(requested.some(url => url.includes('.woff2'))).toBe(true);
});

test('hero, stats and the main sections render with working navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ahmad Rizqy Yourin');
  await expect(page.locator('.profile-photo')).toBeVisible();
  const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
  const photo = await page.locator('.profile-photo').boundingBox();
  expect(photo!.x).toBeGreaterThan(heading!.x + heading!.width - 1);
  await expect(page.getByRole('link', { name: "Let's connect" })).toHaveAttribute('href', 'https://www.linkedin.com/in/rizqyyourin');
  await expect(page.getByRole('link', { name: 'View CV' })).toHaveAttribute('href', '/cv/CV ATS_Ahmad Rizqy Yourin_EN.pdf');
  await expect(page.getByLabel('Quick facts')).toContainText('Years');

  for (const id of ['work', 'experience', 'services', 'progress', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.locator('#experience .experience-item')).toHaveCount(5);
  await expect(page.locator('#experience')).toContainText('Outlier');
  await expect(page.locator('#experience')).toContainText('PT. Bintang Pelajar');

  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Experience' }).click();
  await expect(page.locator('#experience')).toBeInViewport();
  expect(errors).toEqual([]);
});

test('theme switch reveals the new theme from the toggle button', async ({ page }) => {
  await page.addInitScript(() => {
    const nativeAnimate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      if (typeof options === 'object' && options?.pseudoElement === '::view-transition-new(root)') {
        (window as typeof window & { themeReveal?: PropertyIndexedKeyframes }).themeReveal = keyframes as PropertyIndexedKeyframes;
      }
      return nativeAnimate.call(this, keyframes, options);
    };
  });
  await page.goto('/');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => {
    const clipPath = (window as typeof window & { themeReveal?: PropertyIndexedKeyframes }).themeReveal?.clipPath;
    return Array.isArray(clipPath) ? clipPath.length : 0;
  })).toBe(2);
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});

test('theme switch still works without the View Transition API', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, 'startViewTransition', { configurable: true, value: undefined });
  });
  await page.goto('/');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('service card links to Fastwork and loads the video only on demand', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.service-card');
  await expect(card).toContainText('Rp850.000');
  await expect(card.getByRole('link', { name: /Order on Fastwork/ })).toHaveAttribute('href', 'https://fastwork.id/user/yourin/chatbot-30934056');
  await expect(card.locator('iframe')).toHaveCount(0);
  await card.getByRole('button', { name: 'Play the AI chatbot demo video' }).click();
  await expect(card.locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/9uiaC-mX_tA/);
});

test('building in public shows the GitHub graph, the stack and rotating Threads posts', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#progress');
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole('img', { name: /GitHub activity/ })).toBeVisible();
  await expect(section).toContainText('PostgreSQL');
  const quote = section.locator('[aria-live] a');
  const first = await quote.innerText();
  await section.getByRole('button', { name: 'Show post 3' }).click();
  await expect(quote).not.toHaveText(first);
  await expect(quote).toHaveAttribute('href', /threads\.com\/@rizqyyourin\/post\//);
});

test('contact offers email and social profiles as icon links', async ({ page }) => {
  await page.goto('/');
  const contact = page.getByRole('navigation', { name: 'Contact and social links' });
  await expect(contact.getByRole('link', { name: 'Email' })).toHaveAttribute('href', /^mailto:/);
  for (const [name, href] of [['LinkedIn profile', 'linkedin.com/in/rizqyyourin'], ['GitHub profile', 'github.com/rizqyyourin'], ['Instagram profile', 'instagram.com/rizqyyourin'], ['Threads profile', 'threads.net/@rizqyyourin']]) {
    await expect(contact.getByRole('link', { name })).toHaveAttribute('href', new RegExp(href.replace(/[.]/g, '\\.')));
  }
});

test('mobile reflows without horizontal overflow and the menu works', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  const toggle = page.getByRole('button', { name: 'Open navigation menu' });
  await toggle.click();
  await expect(page.locator('#mobile-navigation')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-navigation')).toHaveCount(0);
  await expect(toggle).toBeFocused();
});

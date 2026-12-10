import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const sectionIds = ['home', 'projects', 'services', 'about', 'milestones', 'philosophy', 'notes', 'technology', 'contact'];

async function ready(page: Page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Engineering Digital Experiences.' })).toBeVisible();
}

test('renders one continuous portfolio with real project assets and no page errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  for (const id of sectionIds) await expect(page.locator(`section#${id}`)).toHaveCount(1);
  await expect(page.locator('.project-entry')).toHaveCount(5);
  for (const image of await page.locator('.project-preview img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
  }
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('uses section anchors, direct hashes and browser history', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#notes');
  await expect(page.getByRole('heading', { name: 'From My Desk: Engineering Notes.' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => Math.abs(document.getElementById('notes')!.getBoundingClientRect().top))).toBeLessThan(100);
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
  const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile navigation' : 'Main navigation' });
  await nav.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await page.goBack();
  await expect(page).toHaveURL(/#notes$/);
});

test('opens an accessible project overlay and restores focus and scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  const opener = page.getByRole('button', { name: 'View FixFlow project details' });
  await opener.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await opener.click();
  const dialog = page.getByRole('dialog', { name: 'FixFlow.' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveAttribute('src', '/projects/fixflow.webp');
  await expect(dialog.getByRole('link', { name: 'Live website' })).toHaveAttribute('href', 'https://fixflow-lemon-nu.vercel.app/');
  await expect(dialog.getByText('Technical challenge')).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('position', 'fixed');
  await expect(dialog.getByRole('button', { name: 'Close project details' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThanOrEqual(before - 2);
});

test('validates the email draft without claiming delivery', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await page.getByText('Write a project brief').click();
  const submit = page.getByRole('button', { name: 'Open Email Draft' });
  await submit.click();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await page.getByLabel('Full Name').fill('Test Visitor');
  await page.getByLabel('Email Address').fill('visitor@example.com');
  await page.getByLabel('Project Type').selectOption('Website');
  await page.getByLabel('Subject').fill('Portfolio test');
  await page.getByLabel('Message').fill('This is a local browser test.');
  await submit.click();
  await expect(page.getByRole('link', { name: 'try the email link' })).toHaveAttribute('href', /^mailto:jerahmeel657@gmail\.com\?subject=Portfolio%20test/);
  await expect(page.getByText(/Direct form submission is unavailable/)).toBeVisible();
});

test('supports reduced motion and mobile menu controls', async ({ page, isMobile, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await expect(page.locator('[data-motion]')).toHaveAttribute('data-motion', 'off');
  await expect(page.locator('canvas')).toHaveCount(0);
  const cvLinks = page.getByRole('link', { name: 'Download CV' });
  await expect(cvLinks).toHaveCount(2);
  for (const link of await cvLinks.all()) {
    await expect(link).toHaveAttribute('href', '/cv/Jerahmeel_Njoku_CV.pdf');
    await expect(link).toHaveAttribute('download', '');
  }
  const file = await request.get('/cv/Jerahmeel_Njoku_CV.pdf');
  expect(file.ok()).toBeTruthy();
  expect(file.headers()['content-type']).toContain('application/pdf');
  const expectedHash = '17c417bec2ff8cdca96bee0624b7a9d00e5ac59e210ed1907a6ee58215507402';
  const fileHash = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
  expect(fileHash(await file.body())).toBe(expectedHash);
  const downloadPromise = page.waitForEvent('download');
  await cvLinks.first().click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('Jerahmeel_Njoku_CV.pdf');
  expect(fileHash(await readFile(await download.path()))).toBe(expectedHash);
  if (isMobile) {
    const button = page.getByRole('button', { name: 'Open menu' });
    await button.click();
    const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(menu.getByRole('link', { name: 'Home' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await button.click();
    await menu.getByRole('link', { name: 'Services' }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#services$/);
  }
});

test('opens an accessible contact panel in both themes', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await page.locator('#projects').scrollIntoViewIfNeeded();
  const themeButton = page.getByRole('button', { name: 'Switch to dark mode' });

  for (const theme of ['light', 'dark'] as const) {
    if (theme === 'dark') await themeButton.click();
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
    const trigger = isMobile
      ? page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('button', { name: "Let's Talk" })
      : page.locator('.desktop-contact').getByRole('button', { name: "Let's Talk" });
    await trigger.click();
    const panel = page.getByRole('dialog', { name: isMobile ? "Let's Talk." : 'How would you like to talk?' });
    await expect(panel).toBeVisible();
    await expect(panel.getByRole('link', { name: /Email/ })).toHaveAttribute('href', 'mailto:jerahmeel657@gmail.com');
    await expect(panel.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/JerahmeelN806');
    await expect(panel.getByRole('link', { name: /GitHub/ })).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(panel.getByRole('link', { name: /View my CV/ })).toHaveAttribute('href', '/cv/Jerahmeel_Njoku_CV.pdf');
    await expect(panel.getByRole('link')).toHaveCount(3);
    await expect(panel.getByRole('separator')).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.mouse.move(12, 150);
    await page.screenshot({ path: `test-results/contact-menu-${theme}-${isMobile ? 'mobile' : 'desktop'}.png` });
    if (isMobile) {
      await expect(page.locator('#root')).toHaveAttribute('inert', '');
      await expect(panel.getByRole('button', { name: 'Close contact sheet' })).toBeFocused();
      await panel.getByRole('link', { name: /View my CV/ }).focus();
      await page.keyboard.press('Tab');
      await expect(panel.getByRole('button', { name: 'Close contact sheet' })).toBeFocused();
    } else {
      await expect(panel.getByRole('link', { name: /Email/ })).toBeFocused();
    }
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(page.locator('#root')).not.toHaveAttribute('inert', '');
    await expect(trigger).toBeFocused();
    if (isMobile) {
      await page.getByRole('button', { name: 'Close menu' }).click();
      await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();
    }
    const contactCta = page.locator('#contact .contact-primary-action');
    await contactCta.click();
    await expect(page.getByRole('dialog', { name: isMobile ? "Let's Talk." : 'How would you like to talk?' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(contactCta).toBeFocused();
  }

  const allSocials = page.getByRole('button', { name: 'All socials' });
  await allSocials.click();
  await expect(page.getByRole('dialog', { name: isMobile ? "Let's Talk." : 'How would you like to talk?' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(allSocials).toBeFocused();

  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('button', { name: "Let's Talk" }).click();
    await page.locator('.contact-sheet-backdrop').click({ position: { x: 8, y: 8 } });
    await expect(page.getByRole('dialog', { name: "Let's Talk." })).toBeHidden();
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('button', { name: "Let's Talk" }).click();
    await page.setViewportSize({ width: 1024, height: 730 });
    await expect(page.getByRole('dialog', { name: "Let's Talk." })).toBeHidden();
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
    await expect(page.locator('.desktop-contact').getByRole('button', { name: "Let's Talk" })).toBeFocused();
  } else {
    await page.locator('.desktop-contact').getByRole('button', { name: "Let's Talk" }).click();
    await page.mouse.click(20, 140);
    await expect(page.getByRole('dialog', { name: 'How would you like to talk?' })).toBeHidden();
  }
});

test('keeps the redesigned contact and footer usable across design widths', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The desktop browser checks all requested responsive widths.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  for (const theme of ['light', 'dark'] as const) {
    if (theme === 'dark') await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    for (const [width, height] of [[320, 730], [375, 812], [390, 844], [430, 932], [768, 844], [1024, 768], [1440, 900], [1920, 1080]]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
      await expect(page.getByRole('heading', { name: "Have a project in mind? Let's build something." })).toBeVisible();
      await expect(page.locator('.desktop-contact').getByRole('button', { name: "Let's Talk" })).toBeVisible();
      await expect(page.getByRole('link', { name: /View my CV/ }).last()).toHaveAttribute('href', '/cv/Jerahmeel_Njoku_CV.pdf');
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      await page.locator('#contact').screenshot({ path: `test-results/contact-footer-${theme}-${width}.png` });
      if (width === 320 || width === 390 || width === 1440) await page.screenshot({ path: `test-results/contact-viewport-${theme}-${width}.png` });
      await page.locator('.desktop-contact').getByRole('button', { name: "Let's Talk" }).click();
      const dialog = page.getByRole('dialog', { name: width <= 900 ? "Let's Talk." : 'How would you like to talk?' });
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('link')).toHaveCount(3);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      if (width === 320 || width === 1440) await page.screenshot({ path: `test-results/contact-nav-${theme}-${width}.png` });
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/JerahmeelN806');
  await footer.getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await footer.getByRole('link', { name: 'About me' }).click();
  await expect(page).toHaveURL(/#about$/);
  const allSocials = page.getByRole('button', { name: 'All socials' });
  await allSocials.click();
  await expect(page.getByRole('dialog', { name: 'How would you like to talk?' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(allSocials).toBeFocused();
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect(page).toHaveURL(/#home$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5);
});

test('redirects legacy public routes into the single page', async ({ page }) => {
  await page.goto('/about');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Engineering Digital Experiences.');
});

test('keeps the animated experience usable during fast scrolling', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await ready(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('#contact')).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#philosophy').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'How I Approach Development.' })).toBeVisible();
  if (!isMobile) await page.locator('.philosophy-art').screenshot({ path: 'test-results/philosophy-desktop.png' });
  expect(errors).toEqual([]);
});

test('switches themes while scrolled and restores the saved theme', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await ready(page);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.evaluate(() => document.getElementById('services')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
  const before = await page.evaluate(() => scrollY);
  const toggle = page.getByRole('button', { name: 'Switch to dark mode' });
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.locator('#services').evaluate((node) => getComputedStyle(node).backgroundColor)).toBe('rgb(24, 24, 24)');
  await expect.poll(() => page.evaluate((previous) => Math.abs(scrollY - previous), before)).toBeLessThan(4);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  if (!isMobile) {
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'test-results/theme-dark-desktop.png' });
    await page.locator('#technology').scrollIntoViewIfNeeded();
    await page.locator('#technology').screenshot({ path: 'test-results/theme-dark-marquee-desktop.png' });
    await page.locator('.project-entry').first().screenshot({ path: 'test-results/theme-dark-project-desktop.png' });
    await page.locator('.contact-stage').screenshot({ path: 'test-results/theme-dark-contact-desktop.png' });
  } else {
    await page.screenshot({ path: 'test-results/theme-dark-mobile.png' });
  }
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(16, 16, 16)');
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(errors).toEqual([]);
});

test('loops two accessible skills rows and pauses when requested or offscreen', async ({ page, isMobile }) => {
  await ready(page);
  const section = page.locator('#technology');
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator('[role="listitem"]')).toHaveCount(20);
  await expect(section.locator('.marquee-sequence[aria-hidden="true"]')).toHaveCount(2);
  const tracks = section.locator('.marquee-track');
  await expect(tracks.first()).toHaveAttribute('data-running', 'true');
  await expect(tracks.nth(1)).toHaveAttribute('data-running', 'true');
  if (!isMobile) {
    await section.screenshot({ path: 'test-results/marquee-desktop.png' });
    await section.locator('.marquee-row').first().hover();
    await expect.poll(() => tracks.first().evaluate((node) => getComputedStyle(node).animationPlayState)).toBe('paused');
    await section.getByRole('heading').hover();
    await expect.poll(() => tracks.first().evaluate((node) => getComputedStyle(node).animationPlayState)).toBe('running');
  }
  await section.getByRole('button', { name: 'Pause skills animation' }).click();
  await expect(tracks.first()).toHaveAttribute('data-running', 'false');
  await section.getByRole('button', { name: 'Resume skills animation' }).click();
  await expect(tracks.first()).toHaveAttribute('data-running', 'true');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(tracks.first()).toHaveAttribute('data-running', 'false');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(tracks.first()).toHaveAttribute('data-running', 'true');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(tracks.first()).toHaveAttribute('data-running', 'false');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('shows a static skills list with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  const section = page.locator('#technology');
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole('button', { name: 'Pause skills animation' })).toBeHidden();
  await expect(section.locator('.marquee-track').first()).toHaveCSS('animation-name', 'none');
  await expect(section.locator('.marquee-sequence[aria-hidden="true"]').first()).toBeHidden();
  await expect(section.locator('[role="listitem"]')).toHaveCount(20);
});

test('keeps theme switching available without View Transitions and with reduced motion', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, 'startViewTransition', { configurable: true, value: undefined });
  });
  await ready(page);
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(16, 16, 16)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme-transition', 'fallback');
});

test('shows the real transparent portrait in the hero in both themes', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  const portrait = page.locator('.hero-portrait img');
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveAttribute('fetchpriority', 'high');
  await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth === 950)).toBe(true);
  const imagePixels = await portrait.evaluate((image: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d')!;
    context.drawImage(image, 0, 0);
    return [context.getImageData(0, 0, 1, 1).data[3], context.getImageData(475, 250, 1, 1).data[3]];
  });
  expect(imagePixels[0]).toBe(0);
  expect(imagePixels[1]).toBeGreaterThan(240);
  await expect(portrait).toHaveCSS('mix-blend-mode', 'normal');
  await page.screenshot({ path: `test-results/hero-${isMobile ? 'mobile' : 'desktop'}.png` });
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  if (!isMobile) await page.screenshot({ path: 'test-results/hero-dark-desktop.png' });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('keeps the portrait composition at phone and tablet widths', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The desktop browser checks intermediate responsive widths.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[320, 730], [375, 812], [390, 844], [414, 896], [430, 932], [768, 844]]) {
    await page.setViewportSize({ width, height });
    await ready(page);
    const portrait = page.locator('.hero-portrait img');
    await expect(portrait).toBeVisible();
    await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.screenshot({ path: `test-results/hero-${width}.png` });
  }
});

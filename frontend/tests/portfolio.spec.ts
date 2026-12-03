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
  const cv = page.getByRole('link', { name: 'Download CV' }).first();
  const file = await request.get((await cv.getAttribute('href'))!);
  expect(file.ok()).toBeTruthy();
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

test('redirects legacy public routes into the single page', async ({ page }) => {
  await page.goto('/about');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Engineering Digital Experiences.');
});

test('keeps the animated experience usable during fast scrolling', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await ready(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('#contact')).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#philosophy').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'How I Approach Development.' })).toBeVisible();
  if (!isMobile) await page.locator('.philosophy-art').screenshot({ path: 'test-results/philosophy-desktop.png' });
  expect(errors).toEqual([]);
});

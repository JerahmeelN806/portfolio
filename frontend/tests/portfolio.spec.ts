import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const routes = [
  ['/', 'I build digital experiences that work beautifully.'],
  ['/about', 'A developer who loves building useful things.'],
  ['/projects', 'Projects I’ve built and currently building.'],
  ['/skills', 'Technologies I use to build, ship, and learn.'],
  ['/experience', 'My development journey so far.'],
  ['/contact', 'Have something worth building?'],
  ['/projects/fixflow', 'FixFlow.'],
  ['/projects/butta-health', 'Butta Health.'],
  ['/projects/estatein', 'Estatein.'],
  ['/projects/skincare-system', 'Skincare System.'],
  ['/projects/afield', 'Afield.'],
  ['/projects/missing', 'Project not found'],
  ['/missing', 'Page not found'],
] as const;

async function expectNoOverflow(page: Page) {
  await expect.poll(
    () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    { message: `Horizontal overflow at ${page.url()}` },
  ).toBeLessThanOrEqual(1);
}

test('renders each route with usable layout and assets', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [url, heading] of routes) {
    await page.goto(url);
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
    await expectNoOverflow(page);
    if (process.env.WEBSY_CAPTURES && !url.startsWith('/projects/') && url !== '/missing') {
      await page.screenshot({ path: testInfo.outputPath(`${url.slice(1) || 'home'}.png`), animations: 'disabled' });
    }
    const images = page.locator('main img:visible');
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('filters projects and opens a case study gallery', async ({ page, isMobile }) => {
  if (isMobile) await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projects');
  await expect(page.locator('.project-grid article')).toHaveCount(5);
  for (const [filter, count] of [['In Progress', 1], ['Frontend', 3], ['Full-Stack', 2], ['All Projects', 5]] as const) {
    const button = page.getByRole('button', { name: filter, exact: true });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.project-grid article')).toHaveCount(count);
  }
  await page.getByRole('link', { name: /FixFlow/ }).click();
  await expect(page).toHaveURL(/\/projects\/fixflow$/);
  await expect(page.getByText('Planned features', { exact: true })).toBeVisible();
  const opener = page.getByRole('button', { name: 'View full image' });
  await opener.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(opener).toBeFocused();
  await page.getByRole('link', { name: 'View case study' }).click();
  await expect(page).toHaveURL(/\/projects\/butta-health$/);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1, name: 'FixFlow.' })).toBeVisible();
  await page.goForward();
  await expect(page.getByRole('heading', { level: 1, name: 'Butta Health.' })).toBeVisible();
});

test('validates the contact draft and provides a working email destination', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contact');
  const submit = page.getByRole('button', { name: 'Open Email Draft' });
  await submit.click();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await expect(page.getByText('Enter a valid email address.')).toBeVisible();
  await expect(page.getByText('Choose a project type.')).toBeVisible();
  await page.getByLabel('Full Name').fill('Test Visitor');
  await page.getByLabel('Email Address').fill('visitor@example.com');
  await page.getByLabel('Project Type').selectOption('Website');
  await page.getByLabel('Subject').fill('Portfolio test');
  await page.getByLabel('Message').fill('This is a local browser test.');
  await submit.click();
  await expect(page.getByRole('link', { name: 'try the email link' })).toHaveAttribute('href', /^mailto:jerahmeel657@gmail\.com\?subject=Portfolio%20test/);
  await expect(page.getByText(/Direct form submission is unavailable/)).toBeVisible();
});

test('respects reduced motion and makes the CV available', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Skip intro' })).toHaveCount(0);
  await expect(page.locator('[data-motion]')).toHaveAttribute('data-motion', 'off');
  await expect(page.locator('canvas')).toHaveCount(0);
  const cv = page.getByRole('link', { name: 'Download CV' });
  await expect(cv).toHaveAttribute('download', '');
  const file = await request.get((await cv.getAttribute('href'))!);
  expect(file.ok()).toBeTruthy();
  expect(file.headers()['content-type']).toContain('application/pdf');
});

test('renders an illustration with WebGL unavailable and allows pausing motion', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, context: string, ...args: unknown[]) {
        if (context.startsWith('webgl')) return null;
        return Reflect.apply(original, this, [context, ...args]);
      },
    });
  });
  await page.goto('/about');
  await expect(page.locator('.glass-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.getByRole('button', { name: 'Pause motion' }).click();
  await expect(page.locator('[data-motion]')).toHaveAttribute('data-motion', 'off');
});

test('skips the first-visit intro without replaying it on navigation', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Intro is covered in desktop Chrome');
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } });
  });
  await page.goto('/');
  const skip = page.getByRole('button', { name: 'Skip intro' });
  if (await skip.isVisible()) await page.keyboard.press('Escape');
  await expect(page.getByRole('link', { name: 'View My Work' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click();
  await page.goBack();
  await expect(page.getByRole('link', { name: 'View My Work' })).toBeVisible();
  await expect(skip).toHaveCount(0);
});

test('renders and disposes the WebGL scene on a route change', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Mobile uses the lightweight sculpture');
  await page.setViewportSize({ width: 800, height: 600 });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { value: 4 });
    const getContext = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, context: string, options?: WebGLContextAttributes) {
        return Reflect.apply(getContext, this, [context, context === 'webgl2' ? { ...options, failIfMajorPerformanceCaveat: false } : options]);
      },
    });
  });
  await page.goto('/about');
  await expect(page.locator('.sculpture')).toBeVisible();
  await expect(page.locator('[data-webgl="ready"]')).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.locator('canvas')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('uses responsive navigation with keyboard dismissal', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  if (isMobile) {
    const button = page.getByRole('button', { name: 'Open menu' });
    await button.click();
    const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(menu.getByRole('link', { name: 'Home' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await button.click();
    await menu.getByRole('link', { name: 'Skills' }).click();
    await expect(menu).toBeHidden();
  } else {
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveCount(0);
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Skills' }).click();
  }
  await expect(page).toHaveURL(/\/skills$/);
  await expect(page.getByRole('main')).toBeFocused();
});

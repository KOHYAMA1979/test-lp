import { test, expect } from '@playwright/test';

test.describe('Portfolio LP', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page title is set', async ({ page }) => {
    await expect(page).toHaveTitle(/YourName/);
  });

  test('hero heading is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('main navigation links exist', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav.getByRole('link', { name: /About/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /Works/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /Contact/i })).toBeVisible();
  });

  test('Works section renders project list', async ({ page }) => {
    await page.getByRole('link', { name: /Works/i }).first().click();
    const heading = page.getByRole('heading', { name: /Selected Projects/i });
    await expect(heading).toBeVisible();
  });

  test('scroll to Contact section', async ({ page }) => {
    await page.getByRole('link', { name: /Contact/i }).first().click();
    const heading = page.getByRole('heading', { name: /つくりましょう/i });
    await expect(heading).toBeVisible();
  });

  test('footer copyright is present', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText(String(new Date().getFullYear()));
  });

  // Responsive: mobile viewport
  test('renders correctly at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  // Responsive: tablet viewport
  test('renders correctly at 768px', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});

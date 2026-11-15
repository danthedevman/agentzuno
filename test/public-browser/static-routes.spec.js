import { test, expect } from '@playwright/test';

test('static website never renders self-hosted application routes or calls their API', async ({
  page,
}) => {
  const apiRequests = [];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/api/**', (route) => {
    apiRequests.push(route.request().url());
    return route.abort();
  });
  for (const path of [
    '/login',
    '/register',
    '/setup/database',
    '/invite',
    '/workspace/222222222222222222222222',
    '/app.html',
  ]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: 'Page not found', exact: true })).toBeVisible();
    await expect(page.locator('input, form')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex,nofollow',
    );
  }
  expect(apiRequests).toEqual([]);
  expect(errors).toEqual([]);
  await page.getByRole('link', { name: 'Read the Docs', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Documentation', exact: true })).toBeVisible();
});

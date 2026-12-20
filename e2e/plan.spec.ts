import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/glute_reconstruction/')
})

test('plan page renders its hero and training days', async ({ page }) => {
  await expect(page.getByTestId('plan-hero').getByRole('heading', { level: 1 })).toContainText(
    'Glute-Rekomposition',
  )
  await expect(page.getByTestId('plan-day')).toHaveCount(3)
})

test('plan page switches to English', async ({ page }) => {
  await page.getByRole('button', { name: 'Sprache wechseln' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Glute recomposition')
})

test('plan page stays out of search engines', async ({ page }) => {
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})

test('plan URL without a trailing slash reaches the plan', async ({ page }) => {
  await page.goto('/glute_reconstruction')
  await expect(page).toHaveURL(/\/glute_reconstruction\/$/)
  await expect(page.getByTestId('plan-hero')).toBeVisible()
})

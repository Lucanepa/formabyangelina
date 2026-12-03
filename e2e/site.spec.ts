import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('hero renders', async ({ page }) => {
  const hero = page.getByTestId('hero')
  await expect(hero).toBeVisible()
  await expect(hero.getByRole('heading', { level: 1 })).toContainText('Forma by Angelina')
})

test('all four service cards render', async ({ page }) => {
  const cards = page.locator('[data-testid^="service-card-"]')
  await expect(cards).toHaveCount(4)
})

test('offers 1 and 2 hour booking options', async ({ page }) => {
  const options = page.getByTestId('duration-options').locator('button')
  await expect(options).toHaveCount(2)
  await expect(options.nth(0)).toContainText('CHF 100')
  await expect(options.nth(1)).toContainText('CHF 200')
})

test('shows the package tiers', async ({ page }) => {
  const cards = page.locator('[data-testid^="package-card-"]')
  await expect(cards).toHaveCount(2)
})

test('booking embed mounts', async ({ page }) => {
  const embed = page.getByTestId('booking-embed')
  await embed.scrollIntoViewIfNeeded()
  await expect(embed).toBeVisible()
  // Cal.com injects an <iframe> into the embed container once mounted.
  await expect(embed.locator('iframe')).toHaveCount(1, { timeout: 15_000 })
})

test('footer links to the Impressum and privacy policy', async ({ page }) => {
  const footer = page.locator('footer')
  await footer.getByRole('link', { name: 'Impressum' }).click()
  await expect(page).toHaveURL(/\/impressum$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Impressum')

  await page.locator('footer').getByRole('link', { name: 'Datenschutz' }).click()
  await expect(page).toHaveURL(/\/datenschutz$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Datenschutzerklärung')
})

test('legal pages link back to the home page sections', async ({ page }) => {
  await page.goto('/impressum')
  await page.getByRole('link', { name: 'Angebot' }).click()
  await expect(page).toHaveURL(/\/#services$/)
  await expect(page.getByTestId('hero')).toBeVisible()
})

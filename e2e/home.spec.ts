import { test, expect } from '@playwright/test'
test('home page shows title', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Nuxt Edge SaaS Starter')).toBeVisible()
})

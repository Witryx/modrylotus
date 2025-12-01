import { test, expect } from '@playwright/test';

test('přidání produktu do košíku ukáže součet', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Přidat' }).first().click();

  await expect(page.getByText('Vybrané produkty')).toBeVisible();

  const total = page.locator('.cart-total strong');
  await expect(total).toHaveText(/Kč/);

  await page.getByRole('button', { name: 'Vyprázdnit' }).click();
  await expect(page.getByText('Košík je prázdný')).toBeVisible();
});

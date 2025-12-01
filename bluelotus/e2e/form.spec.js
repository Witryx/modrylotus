import { test, expect } from '@playwright/test';

test('odeslání kontaktního formuláře projde validací', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Jan Novák').fill('Test Tester');
  await page.getByPlaceholder('vas@email.cz').fill('tester@example.com');
  await page.getByPlaceholder('Zajímá mě dostupnost...').fill('Rád bych info o větším balení.');

  await page.getByRole('button', { name: 'Odeslat' }).click();

  await expect(page.getByText('Zpráva byla')).toBeVisible();
});

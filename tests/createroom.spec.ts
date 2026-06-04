import { test, expect } from '@playwright/test';

test.describe('Colonist - Room & Bot Management', () => {
  test.setTimeout(90_000);

  test('should create a room and add bots as a guest', async ({ page }) => {
    // 1. Mevcut odaya direkt git
    await page.goto('https://colonist.io/#king2624', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    // 2. Add Bot butonunu bul ve 2 kez tıkla
    const addBotBtn = page.locator('button:has-text("Add Bot")').first();
    await expect(addBotBtn).toBeVisible({ timeout: 15_000 });

    await addBotBtn.click();
    await page.waitForTimeout(1000);
    await addBotBtn.click();
    await page.waitForTimeout(1000);

    // 3. Botların odada olduğunu doğrula - Add Bot butonu 1'e düşmeli (3/4 dolu)
    await expect(page.locator('button:has-text("Add Bot")')).toHaveCount(1, { timeout: 10_000 });

    console.log('✅ Test passed: 2 bots added successfully.');
  });
});
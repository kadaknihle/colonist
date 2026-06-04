import { test } from '@playwright/test';
import { chromium } from 'patchright';

test.describe('Colonist - Room & Bot Management', () => {
  test.setTimeout(90_000);

  test('should create a room and add bots as a guest', async () => {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    // 1. Ana sayfaya git
    await page.goto('https://colonist.io/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    // 2. Play with Friends tıkla
    await page.waitForSelector('text=Play with Friends', { state: 'attached', timeout: 10_000 });
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button, a')).find(
        el => /play with friends/i.test(el.textContent || '')
      );
      (btn as HTMLElement)?.click();
    });
    await page.waitForTimeout(3000);

    // 3. Create Room tıkla
    await page.waitForSelector('#m-lobby-create-room-btn', { state: 'attached', timeout: 15_000 });
    await page.evaluate(() => {
      (document.querySelector('#m-lobby-create-room-btn') as HTMLElement)?.click();
    });
    await page.waitForTimeout(4000);

    // 4. Add Bot butonunu bekle
    await page.waitForSelector('#add-bot-button', { state: 'attached', timeout: 15_000 });

    // 5. İlk botu ekle (index 1)
    await page.evaluate(() => {
      (document.querySelectorAll('#add-bot-button')[1] as HTMLElement)?.click();
    });
    await page.waitForTimeout(1500);

    // 6. İkinci botu ekle (index 1)
    await page.evaluate(() => {
      (document.querySelectorAll('#add-bot-button')[2] as HTMLElement)?.click();
    });
    await page.waitForTimeout(1500);

    // 7. Botların eklendiğini doğrula
    const playerCount = await page.evaluate(() => {
      return document.querySelector('.scene_room_player_list')?.querySelectorAll('.room_player_name').length;
    });

    console.log(`Player Count: ${playerCount}`);
    if (playerCount && playerCount >= 3) {
      console.log('✅ Test passed: 2 bots added successfully.');
    } else {
      throw new Error(`❌ Bot could not be added . Player Count is: ${playerCount}`);
    }

    await browser.close();
  });
});
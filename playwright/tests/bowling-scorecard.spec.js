import { expect, test } from '@playwright/test';

const PLAYERS = ['Mia', 'Jonas', 'Leonie', 'Ben', 'Samira'];

async function enterPins(page, pins) {
  await page.locator('#pins-input').fill(String(pins));
  await page.locator('#record-roll').click();
}

async function playSameRollForAll(page, pins) {
  for (let frame = 0; frame < 10; frame += 1) {
    for (const player of PLAYERS) {
      await expect(page.locator('#current-player')).toHaveText(player);
      const rollsPerFrame = frame === 9 && pins === 5 ? 3 : 2;
      for (let roll = 0; roll < rollsPerFrame; roll += 1) await enterPins(page, pins);
    }
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/frontend/');
});

test('accepts successive rolls with Enter and keeps the empty input focused', async ({ page }) => {
  const input = page.locator('#pins-input');
  await expect(input).toBeEmpty();
  await expect(input).toBeFocused();
  await input.press('Enter');
  await expect(page.locator('#status-message')).toContainText('Enter a number');
  await expect(page.locator('#turn-caption')).toContainText('first roll');
  await input.fill('3');
  await input.press('Enter');
  await expect(input).toBeEmpty();
  await expect(input).toBeFocused();
  await expect(page.locator('#turn-caption')).toContainText('second roll');
  await input.fill('0');
  await input.press('Enter');
  await expect(input).toBeEmpty();
  await expect(input).toBeFocused();
  await expect(page.locator('#current-player')).toHaveText('Jonas');
  await expect(page.locator('#score-rows tr').first().locator('.frame-score').first()).toHaveText('3');
  await input.fill('4');
  await input.press('Enter');
  await expect(page.locator('#score-rows tr').first().locator('.frame-score').first()).toHaveText('3');
  await expect(page.locator('#score-rows tr').nth(1).locator('.frame-box').first()).toHaveText('4');
  await expect(input).toBeEmpty();
  await expect(input).toBeFocused();
  await page.locator('#reset-game').click();
  await expect(input).toBeEmpty();
  await expect(input).toBeFocused();
});

test('shows five players and advances to the next bowler after a frame', async ({ page }) => {
  await expect(page.locator('#score-rows tr')).toHaveCount(5);
  await expect(page.locator('#current-player')).toHaveText('Mia');
  await enterPins(page, 0);
  await expect(page.locator('#current-player')).toHaveText('Mia');
  await enterPins(page, 0);
  await expect(page.locator('#current-player')).toHaveText('Jonas');
});

test('scores a gutter game as zero for all five players', async ({ page }) => {
  await playSameRollForAll(page, 0);
  await expect(page.locator('.total-frame .frame-score')).toHaveText(['0', '0', '0', '0', '0']);
  await expect(page.locator('#status-message')).toContainText('All five games are complete');
});

test('scores one pin on every roll as twenty for all five players', async ({ page }) => {
  await playSameRollForAll(page, 1);
  await expect(page.locator('.total-frame .frame-score')).toHaveText(['20', '20', '20', '20', '20']);
});

test('scores five pins on each roll as ten spares and 150 for all five players', async ({ page }) => {
  await playSameRollForAll(page, 5);
  await expect(page.locator('.total-frame .frame-score')).toHaveText(['150', '150', '150', '150', '150']);
});

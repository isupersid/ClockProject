/**
 * Acceptance tests for User Story 3: Adjust Time Across All Clocks
 *
 * User Story: As a user planning events across timezones, I want to scroll on any clock
 * to adjust time and see how that time corresponds across all other timezones.
 *
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { test, expect } from '@playwright/test';

test.describe('User Story 3: Adjust Time Across All Clocks', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForSelector('.clock-container', { timeout: 5000 });
  });

  test('T056: should advance time when scrolling up', async ({ page }) => {
    // Given: multiple clocks are displayed
    // When: the user scrolls up on any clock

    // Get initial time display (we'll check if it changes)
    const firstClock = page.locator('.clock-container').first();
    const initialMinuteRotation = await firstClock.locator('.minute-hand').evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    // Scroll up on the first clock (deltaY negative = scroll up)
    await firstClock.hover();
    await page.mouse.wheel(0, -100);

    // Wait a bit for the update
    await page.waitForTimeout(500);

    // Then: time advances 15 minutes on all clocks
    const newMinuteRotation = await firstClock.locator('.minute-hand').evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    // The rotation should have changed
    expect(newMinuteRotation).not.toBe(initialMinuteRotation);

    // Reset button should now be visible
    const resetBtn = page.locator('#reset-btn');
    await expect(resetBtn).not.toHaveClass(/hidden/);
  });

  test('T057: should rewind time when scrolling down', async ({ page }) => {
    // Given: multiple clocks are displayed
    // When: the user scrolls down on any clock

    const firstClock = page.locator('.clock-container').first();
    const initialMinuteRotation = await firstClock.locator('.minute-hand').evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    // Scroll down on the first clock (deltaY positive = scroll down)
    await firstClock.hover();
    await page.mouse.wheel(0, 100);

    await page.waitForTimeout(500);

    // Then: time rewinds 15 minutes on all clocks
    const newMinuteRotation = await firstClock.locator('.minute-hand').evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    expect(newMinuteRotation).not.toBe(initialMinuteRotation);
  });

  test('T058: should synchronize time across all clocks', async ({ page }) => {
    // Given: multiple clocks are displayed (default 3 clocks)
    // When: user adjusts time on one clock

    const allClocks = page.locator('.clock-container');
    const clockCount = await allClocks.count();
    expect(clockCount).toBeGreaterThanOrEqual(3);

    // Get initial rotations for all clocks
    const initialRotations = [];
    for (let i = 0; i < clockCount; i++) {
      const rotation = await allClocks.nth(i).locator('.minute-hand').evaluate((el) => {
        return window.getComputedStyle(el).transform;
      });
      initialRotations.push(rotation);
    }

    // Scroll on the SECOND clock
    await allClocks.nth(1).hover();
    await page.mouse.wheel(0, -100);

    await page.waitForTimeout(500);

    // Then: ALL clocks should update (verify all have changed)
    let changedCount = 0;
    for (let i = 0; i < clockCount; i++) {
      const newRotation = await allClocks.nth(i).locator('.minute-hand').evaluate((el) => {
        return window.getComputedStyle(el).transform;
      });
      if (newRotation !== initialRotations[i]) {
        changedCount++;
      }
    }

    // All clocks should have updated
    expect(changedCount).toBe(clockCount);
  });

  test('T059: should return to current time when reset button is clicked', async ({ page }) => {
    // Given: user has adjusted time
    const firstClock = page.locator('.clock-container').first();

    // Adjust time by scrolling
    await firstClock.hover();
    await page.mouse.wheel(0, -100);
    await page.waitForTimeout(500);

    // Verify reset button is visible
    const resetBtn = page.locator('#reset-btn');
    await expect(resetBtn).not.toHaveClass(/hidden/);

    // When: user clicks reset button
    await resetBtn.click();
    await page.waitForTimeout(1500); // Wait for clocks to update

    // Then: reset button should be hidden again
    await expect(resetBtn).toHaveClass(/hidden/);

    // And clocks should be updating in real-time again
    // (we can verify by checking if seconds are changing)
    const initialSecondRotation = await firstClock.locator('.second-hand').evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    await page.waitForTimeout(2000);

    const newSecondRotation = await firstClock.locator('.second-hand').evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    // Seconds should be moving (real-time mode)
    expect(newSecondRotation).not.toBe(initialSecondRotation);
  });
});

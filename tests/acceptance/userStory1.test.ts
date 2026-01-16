/**
 * Acceptance tests for User Story 1: View Default Clocks
 *
 * User Story: As a user visiting the website for the first time, I want to immediately see
 * clocks displaying times from major cities around the world so I can quickly understand
 * what the site does and get value without any setup.
 *
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { test, expect } from '@playwright/test';

test.describe('User Story 1: View Default Clocks', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the application
    await page.goto('http://localhost:5173');
  });

  test('T024: should display 3 default clocks on page load', async ({ page }) => {
    // Given: a user visits the website for the first time
    // When: the page loads
    // Then: the user sees 3 analog clocks

    // Wait for clocks to render
    await page.waitForSelector('.clock-container', { timeout: 5000 });

    // Count the number of clock containers
    const clockCount = await page.locator('.clock-container').count();
    expect(clockCount).toBe(3);

    // Verify the clocks are for the expected cities
    const cityNames = await page.locator('.clock-city-name').allTextContents();
    expect(cityNames).toContain('New York');
    expect(cityNames).toContain('London');
    expect(cityNames).toContain('Tokyo');
  });

  test('T025: should display city names and analog clock faces', async ({ page }) => {
    // Given: the page is loaded
    // When: the user views each clock
    // Then: each clock displays the city name and analog format with hour/minute/second hands

    await page.waitForSelector('.clock-container', { timeout: 5000 });

    // Check that each clock has a city name
    const cityNames = await page.locator('.clock-city-name');
    expect(await cityNames.count()).toBe(3);

    // Verify each city name is visible
    for (let i = 0; i < 3; i++) {
      await expect(cityNames.nth(i)).toBeVisible();
      const text = await cityNames.nth(i).textContent();
      expect(text).toBeTruthy();
      expect(text!.length).toBeGreaterThan(0);
    }

    // Check that each clock has an analog clock face
    const clockFaces = await page.locator('.clock-face');
    expect(await clockFaces.count()).toBe(3);

    // Verify each clock has hour, minute, and second hands
    for (let i = 0; i < 3; i++) {
      const clockFace = clockFaces.nth(i);
      const hourHand = clockFace.locator('.hour-hand');
      const minuteHand = clockFace.locator('.minute-hand');
      const secondHand = clockFace.locator('.second-hand');

      await expect(hourHand).toBeVisible();
      await expect(minuteHand).toBeVisible();
      await expect(secondHand).toBeVisible();
    }
  });

  test('T026: should update clocks in real-time', async ({ page }) => {
    // Given: multiple clocks are displayed
    // When: time passes
    // Then: all clocks update their time displays to reflect current time

    await page.waitForSelector('.clock-container', { timeout: 5000 });

    // Get initial rotation of a second hand
    const secondHand = page.locator('.second-hand').first();
    const initialRotation = await secondHand.evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    // Wait for at least 2 seconds (enough time for visible change)
    await page.waitForTimeout(2000);

    // Get new rotation of the same second hand
    const newRotation = await secondHand.evaluate((el) => {
      return window.getComputedStyle(el).transform;
    });

    // The rotation should have changed (clocks are ticking)
    expect(newRotation).not.toBe(initialRotation);
  });
});

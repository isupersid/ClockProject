/**
 * Acceptance tests for User Story 2: Add Custom Cities
 *
 * User Story: As a user who wants to track specific cities, I want to add clocks for
 * cities that matter to me so I can monitor times in locations relevant to my needs.
 *
 * These tests MUST FAIL initially (red state) before implementation begins.
 */

import { test, expect } from '@playwright/test';

test.describe('User Story 2: Add Custom Cities', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    // Wait for default clocks to load
    await page.waitForSelector('.clock-container', { timeout: 5000 });
  });

  test('T037: should show city selector when + button is clicked', async ({ page }) => {
    // Given: the user is viewing the clock display
    // When: the user clicks the + button
    const addButton = page.locator('#add-city-btn');
    await addButton.click();

    // Then: a city selector interface appears
    const citySelector = page.locator('.city-selector');
    await expect(citySelector).toBeVisible();

    // Verify it shows a list of cities
    const cityList = page.locator('.city-list');
    await expect(cityList).toBeVisible();
  });

  test('T038: should add new clock when city is selected', async ({ page }) => {
    // Given: the city selector is open
    await page.click('#add-city-btn');
    await page.waitForSelector('.city-selector');

    // Count initial clocks (should be 3 default clocks)
    const initialCount = await page.locator('.clock-container').count();
    expect(initialCount).toBe(3);

    // When: the user selects a city from the list
    // Click on Paris (should be in the list)
    const parisOption = page.locator('.city-option').filter({ hasText: 'Paris' });
    await parisOption.click();

    // Then: a new analog clock is added to the display
    await page.waitForTimeout(500); // Wait for clock to be added
    const newCount = await page.locator('.clock-container').count();
    expect(newCount).toBe(4);

    // Verify Paris clock appears
    const parisClockName = page.locator('.clock-city-name').filter({ hasText: 'Paris' });
    await expect(parisClockName).toBeVisible();
  });

  test('T039: should filter cities when searching', async ({ page }) => {
    // Given: the city selector is open
    await page.click('#add-city-btn');
    await page.waitForSelector('.city-selector');

    // When: the user types in the search box
    const searchInput = page.locator('.city-search-input');
    await searchInput.fill('paris');

    // Then: the list filters to show matching cities
    const cityOptions = page.locator('.city-option');
    const count = await cityOptions.count();

    // Should show Paris (and potentially other cities with "paris" in name/country)
    expect(count).toBeGreaterThan(0);

    // Verify Paris is in the filtered results
    const parisOption = cityOptions.filter({ hasText: 'Paris' });
    await expect(parisOption).toBeVisible();
  });

  test('T040: should remove clock when delete button is clicked', async ({ page }) => {
    // Given: a user-added clock exists
    await page.click('#add-city-btn');
    await page.waitForSelector('.city-selector');

    // Add Paris
    const parisOption = page.locator('.city-option').filter({ hasText: 'Paris' });
    await parisOption.click();
    await page.waitForTimeout(500);

    // Verify Paris clock exists
    const parisContainer = page.locator('.clock-container').filter({
      has: page.locator('.clock-city-name', { hasText: 'Paris' })
    });
    await expect(parisContainer).toBeVisible();

    // When: the user clicks the delete button on that clock
    const deleteButton = parisContainer.locator('.clock-delete-btn');
    await deleteButton.click();

    // Then: the clock is removed from the display
    await page.waitForTimeout(500);
    const parisContainerAfter = page.locator('.clock-container').filter({
      has: page.locator('.clock-city-name', { hasText: 'Paris' })
    });
    await expect(parisContainerAfter).not.toBeVisible();

    // Verify we're back to 3 clocks
    const finalCount = await page.locator('.clock-container').count();
    expect(finalCount).toBe(3);
  });
});

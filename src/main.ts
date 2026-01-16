/**
 * Main application entry point
 * Initializes the World Clock application
 */

import './styles/main.css';
import { ClockGrid } from './components/ClockGrid';
import { CitySelector } from './components/CitySelector';
import { getDefaultCities, getCityById, isCityAlreadyAdded } from './services/cityService';
import { saveCityIds, loadCityIds } from './utils/storage';
import {
  createTimeState,
  setManualMode,
  setRealtimeMode,
  calculateAdjustedTime,
  getCurrentTime
} from './services/timeService';
import type { City } from './types/City';
import type { TimeState } from './types/TimeState';

let clockGrid: ClockGrid;
let citySelector: CitySelector;
let updateInterval: number | null = null;
let addedCityIds: string[] = [];
let timeState: TimeState = createTimeState();

/**
 * Initialize the application
 */
async function initApp(): Promise<void> {
  const app = document.querySelector<HTMLDivElement>('#app');

  if (!app) {
    console.error('App root element not found');
    return;
  }

  // Create basic app structure
  app.innerHTML = `
    <header>
      <h1>World Clock</h1>
      <div>
        <button id="add-city-btn" aria-label="Add a new city clock">+ Add City</button>
        <button id="reset-btn" class="hidden" aria-label="Reset all clocks to current time">Reset to Now</button>
      </div>
    </header>
    <main role="main">
      <div class="clock-grid" id="clock-grid" role="list" aria-label="World clocks">
        <div class="loading" role="status" aria-live="polite">Loading clocks...</div>
      </div>
    </main>
  `;

  try {
    // Initialize clock grid
    clockGrid = new ClockGrid('clock-grid');

    // Clear loading message
    const gridElement = document.getElementById('clock-grid');
    if (gridElement) {
      gridElement.innerHTML = '';
    }

    // Initialize city selector
    citySelector = new CitySelector(handleCitySelected);
    app.appendChild(citySelector.getElement());

    // Setup add city button
    const addCityBtn = document.getElementById('add-city-btn');
    addCityBtn?.addEventListener('click', () => citySelector.show());

    // Setup reset button
    const resetBtn = document.getElementById('reset-btn');
    resetBtn?.addEventListener('click', handleResetToNow);

    // Setup scroll event handler on clock grid
    const clockGridElement = document.getElementById('clock-grid');
    clockGridElement?.addEventListener('wheel', handleScroll, { passive: false });

    // Load and display default clocks (New York, London, Tokyo)
    await initializeDefaultClocks();

    // Load and display saved cities from localStorage
    await loadSavedCities();

    // Start real-time updates (update every 1000ms = 1 second)
    startRealtimeUpdates();

    console.log('World Clock app initialized with default clocks');
  } catch (error) {
    console.error('Failed to initialize app:', error);
    const gridElement = document.getElementById('clock-grid');
    if (gridElement) {
      gridElement.innerHTML = '<div class="error">Failed to load clocks. Please refresh the page.</div>';
    }
  }
}

/**
 * Initialize default clocks (New York, London, Tokyo)
 */
async function initializeDefaultClocks(): Promise<void> {
  const defaultCities = await getDefaultCities();

  defaultCities.forEach(city => {
    clockGrid.addClock(city, true);
    addedCityIds.push(city.id);
  });
}

/**
 * Load saved cities from localStorage
 */
async function loadSavedCities(): Promise<void> {
  const savedIds = loadCityIds();

  // Filter out cities that are already displayed (default cities)
  const newCityIds = savedIds.filter(id => !isCityAlreadyAdded(id, addedCityIds));

  // Load and add each saved city
  for (const cityId of newCityIds) {
    const city = await getCityById(cityId);
    if (city) {
      addClock(city);
    }
  }
}

/**
 * Handle when a city is selected from the selector
 */
async function handleCitySelected(city: City): Promise<void> {
  // Check if already added
  if (isCityAlreadyAdded(city.id, addedCityIds)) {
    citySelector.showMessage(`${city.name} is already added`, 'error');
    return;
  }

  // Add the clock
  addClock(city);
}

/**
 * Add a clock for a city
 */
function addClock(city: City): void {
  clockGrid.addClock(city, false, () => removeClock(city.id));
  addedCityIds.push(city.id);

  // Save to localStorage
  saveCityIds(addedCityIds);
}

/**
 * Remove a clock by city ID
 */
function removeClock(cityId: string): void {
  clockGrid.removeClock(cityId);

  // Update addedCityIds
  addedCityIds = addedCityIds.filter(id => id !== cityId);

  // Save to localStorage
  saveCityIds(addedCityIds);
}

/**
 * Handle mouse wheel scroll to adjust time
 * Scroll up = advance time, Scroll down = rewind time
 */
function handleScroll(event: WheelEvent): void {
  event.preventDefault();

  // Determine scroll direction (negative = up = forward, positive = down = backward)
  const scrollDelta = event.deltaY;
  const offsetChange = scrollDelta < 0 ? 15 : -15;

  // Switch to manual mode or update offset
  const currentOffset = timeState.mode === 'manual' ? timeState.offset : 0;
  const newOffset = currentOffset + offsetChange;

  timeState = setManualMode(timeState, newOffset);

  // Show reset button
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.classList.remove('hidden');
  }

  // Update all clocks with adjusted time
  updateClocksWithTimeState();
}

/**
 * Handle reset to now button click
 * Returns to realtime mode
 */
function handleResetToNow(): void {
  // Switch back to realtime mode
  timeState = setRealtimeMode();

  // Hide reset button
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.classList.add('hidden');
  }

  // Update all clocks with current time
  updateClocksWithTimeState();
}

/**
 * Update all clocks based on current time state
 */
function updateClocksWithTimeState(): void {
  if (timeState.mode === 'realtime') {
    // In realtime mode, show current time
    clockGrid.updateAllClocks();
  } else {
    // In manual mode, show adjusted time
    const currentTime = getCurrentTime();
    const adjustedTime = calculateAdjustedTime(currentTime, timeState.offset);
    clockGrid.updateAllClocks(adjustedTime);
  }
}

/**
 * Start real-time clock updates
 * Updates all clocks every second
 */
function startRealtimeUpdates(): void {
  // Clear any existing interval
  if (updateInterval !== null) {
    clearInterval(updateInterval);
  }

  // Update immediately
  updateClocksWithTimeState();

  // Then update every second
  updateInterval = setInterval(() => {
    updateClocksWithTimeState();
  }, 1000) as unknown as number;
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

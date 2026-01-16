# Quickstart Guide: World Clock Website

**Last Updated**: 2026-01-15
**Feature**: World Clock Website
**Audience**: Developers and end users

## For Developers

### Prerequisites

- **Node.js**: Version 18 or higher
- **npm**: Version 9 or higher
- **Modern browser**: Chrome, Firefox, Safari, or Edge (latest 2 versions)
- **Git**: For cloning the repository

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   git clone <repository-url>
   cd ClockProject
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - Navigate to `http://localhost:5173` (default Vite port)
   - You should see 3 default clocks for New York, London, and Tokyo

### Running Tests

**Unit and Integration Tests** (Vitest):
```bash
npm test                 # Run all unit/integration tests
npm test -- --watch      # Run in watch mode
npm test -- --coverage   # Run with coverage report
```

**Acceptance/E2E Tests** (Playwright):
```bash
npm run test:e2e         # Run acceptance tests in headless mode
npm run test:e2e -- --ui # Run with Playwright UI
npm run test:e2e -- --debug # Run in debug mode
```

**Test all**:
```bash
npm run test:all         # Run both unit and E2E tests
```

### Building for Production

```bash
npm run build            # Build optimized production bundle
npm run preview          # Preview production build locally
```

Output will be in `dist/` directory, ready for deployment to any static hosting service.

### Project Structure

```
ClockProject/
├── src/
│   ├── components/      # UI components (Clock, CitySelector, ClockGrid) - TypeScript
│   ├── services/        # Business logic (timeService, cityService) - TypeScript
│   ├── types/           # TypeScript type definitions (City, Clock, TimeState)
│   ├── data/            # Static city/timezone database (JSON)
│   ├── utils/           # Helper functions (storage) - TypeScript
│   ├── styles/          # CSS styling
│   └── main.ts          # Application entry point - TypeScript
├── tests/
│   ├── unit/            # Unit tests for services/utilities - TypeScript
│   ├── integration/     # Integration tests for component interactions - TypeScript
│   └── acceptance/      # E2E tests mapping to user stories - TypeScript
├── public/              # Static assets (index.html, favicon)
├── tsconfig.json        # TypeScript configuration (strict mode)
└── specs/001-world-clock/  # Feature documentation (this directory)
```

**Note**: This project uses **TypeScript** for type safety and better developer experience. All source files use `.ts` extensions.

---

## For End Users

### Getting Started

1. **Open the World Clock Website** in your browser
2. You'll immediately see **3 clocks** displaying the current time for:
   - **New York** (Eastern Time)
   - **London** (GMT/BST)
   - **Tokyo** (Japan Standard Time)

These clocks update in real-time every second.

---

## Using the World Clock

### View Current Times (Default Clocks)

When you first load the page, you'll see analog clocks for New York, London, and Tokyo. Each clock shows:
- The **city name** at the top
- An **analog clock face** with hour, minute, and second hands
- The time updates **automatically** in real-time

**No setup required** - just open the page and you can immediately see the times!

---

### Add a Custom City

Want to track time in a different city? Here's how:

1. **Click the + button** in the top-right corner
2. A **city selector** will appear showing a list of available cities
3. **Type to search** - start typing a city name to filter the list
   - Example: Type "paris" to find Paris
4. **Click on a city** to add it
5. A new clock for that city will appear on the screen

**Example cities available**: Paris, Singapore, Sydney, Dubai, Los Angeles, Berlin, Mumbai, and 40+ more.

---

### Remove a City Clock

Changed your mind about a city? You can remove clocks you've added:

1. **Hover over the clock** you want to remove
2. **Click the delete button** (X icon) in the top-right corner of the clock
3. The clock will be removed from the screen

**Note**: You cannot remove the 3 default clocks (New York, London, Tokyo) - only cities you've added yourself.

---

### Adjust Time to Plan Meetings

Need to find a good meeting time across timezones? Use the time adjustment feature:

1. **Hover over any clock**
2. **Scroll up** (mouse wheel up) to move time **forward**
   - Time advances in 15-minute increments
   - Example: 2:00 PM → 2:15 PM → 2:30 PM
3. **Scroll down** (mouse wheel down) to move time **backward**
   - Time moves back in 15-minute increments
   - Example: 2:00 PM → 1:45 PM → 1:30 PM

**All clocks synchronize automatically!** When you adjust one clock, all other clocks update to show the corresponding time in their timezone.

**Example**:
- You scroll a clock forward to 10:00 AM in New York
- London clock automatically shows 3:00 PM (5 hours ahead)
- Tokyo clock automatically shows 12:00 AM next day (14 hours ahead)

---

### Reset to Current Time

After adjusting time, want to go back to real-time?

1. **Click the "Reset to Now" button** (top of the page)
2. All clocks will return to showing the current actual time
3. Clocks will resume real-time updates (ticking every second)

---

## Tips & Tricks

### Finding Cities Quickly
- The city selector supports **live search** - just start typing and the list filters instantly
- Cities are organized alphabetically
- Search works on both city names and country names

### Managing Multiple Clocks
- You can add up to **15 clocks** at once
- The layout automatically adjusts to fit all clocks on screen
- On smaller screens, clocks may stack vertically for better visibility

### Time Adjustment Precision
- Each scroll notch adjusts time by **15 minutes**
- This is ideal for finding meeting times (most meetings start on quarter-hours)
- Scroll multiple times quickly to jump hours ahead/behind

### Browser Storage
- Your added cities are **saved in your browser**
- When you close and reopen the page, your custom clocks reappear
- This works per-browser (different browsers won't share your clock selection)

---

## Troubleshooting

### Clocks not updating?
- **Refresh the page** - this will restart the real-time updates
- Check that your browser allows JavaScript - the app requires it
- Make sure your system time is correct (clocks use your device's timezone info)

### Can't add a city?
- **Check if it's already added** - you can't add duplicate cities
- If you see the city in the list but can't click it, it may already be on screen
- Try removing a clock first if you've hit the 15-clock limit

### Delete button not working?
- You **cannot delete the 3 default clocks** (New York, London, Tokyo)
- The delete button only appears on cities you've added yourself
- If you don't see a delete button, it's a default clock

### Time adjustment feels stuck?
- **Click "Reset to Now"** to return to real-time mode
- Try scrolling on a different clock
- Refresh the page to reset all state

---

## Keyboard Shortcuts

Currently, all interactions are mouse-based. Keyboard shortcuts may be added in future versions based on user feedback.

---

## Browser Compatibility

**Supported browsers**:
- Google Chrome (latest 2 versions)
- Mozilla Firefox (latest 2 versions)
- Apple Safari (latest 2 versions)
- Microsoft Edge (latest 2 versions)

**Mobile devices**:
- The app works on tablets and mobile phones
- Touch gestures (swipe up/down) are not currently supported for time adjustment
- Use the on-screen controls to add/remove cities

---

## Privacy & Data

- **No data leaves your browser** - all functionality is client-side
- **No account required** - just open and use
- **No tracking or analytics** - your usage is completely private
- **Browser storage only** - your city preferences are saved locally using localStorage

---

## Getting Help

For technical issues or feature requests:
- Check the [GitHub Issues](../../issues) page
- Review the [full specification](spec.md) for detailed feature descriptions
- Contact the development team via [repository discussions](../../discussions)

---

## Feature Roadmap

Potential future enhancements (not yet implemented):
- Touch gesture support for mobile time adjustment
- Custom color themes for different clocks
- Ability to rename/label clocks
- Export clock configurations to share with others
- Time zone comparison view (side-by-side time tables)

---

## Quick Reference

| Action | How To Do It |
|--------|-------------|
| **View default clocks** | Just open the page - they appear automatically |
| **Add a city** | Click + button → Search/select city |
| **Remove a city** | Click delete button (X) on the clock |
| **Adjust time forward** | Scroll mouse wheel up on any clock |
| **Adjust time backward** | Scroll mouse wheel down on any clock |
| **Reset to current time** | Click "Reset to Now" button |
| **Search for a city** | Type in the city selector search box |

---

**Enjoy using the World Clock Website!** 🌍🕐

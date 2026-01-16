# Data Model: World Clock Website

**Date**: 2026-01-15
**Feature**: World Clock Website
**Purpose**: Define data structures, entities, relationships, and validation rules

## Overview

This application manages three primary entities: **Cities** (static database), **Clocks** (runtime state), and **TimeState** (global time mode). All data is client-side with no backend persistence.

---

## Entities

### 1. City

Represents a geographic location with timezone information.

**Fields**:
| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `id` | string | Yes | Unique identifier (e.g., "new_york") | Lowercase, underscores, unique |
| `name` | string | Yes | Display name (e.g., "New York") | Non-empty string |
| `timezone` | string | Yes | IANA timezone identifier (e.g., "America/New_York") | Valid IANA timezone |
| `utcOffset` | string | Yes | UTC offset including DST (e.g., "UTC-5/UTC-4") | Format: "UTC±N/UTC±N" |
| `country` | string | Yes | Country name for filtering/grouping | Non-empty string |

**Example**:
```json
{
  "id": "new_york",
  "name": "New York",
  "timezone": "America/New_York",
  "utcOffset": "UTC-5/UTC-4",
  "country": "United States"
}
```

**Constraints**:
- `id` must be unique across all cities in database
- `timezone` must be a valid IANA timezone that works with `Intl.DateTimeFormat`
- `utcOffset` shows both standard and daylight time offsets (slash-separated)

**Source**: Static JSON file (`src/data/cities.json`) with 50+ entries

**Relationships**:
- One City → Many Clocks (a city can appear in multiple clock instances if re-added)
- Actually: One City → One Clock (FR-011 prevents duplicates, so 1:1 at runtime)

---

### 2. Clock

Represents a single analog clock display instance in the UI.

**Fields**:
| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `id` | string | Yes | Unique clock instance ID (e.g., "clock_1") | Unique per clock |
| `cityId` | string | Yes | Reference to City.id | Must match existing City |
| `isDefault` | boolean | Yes | Whether this is a default clock | Boolean |
| `currentTime` | Date | Yes | Current displayed time for this clock | Valid Date object |

**Example**:
```json
{
  "id": "clock_1",
  "cityId": "new_york",
  "isDefault": true,
  "currentTime": "2026-01-15T14:30:00.000Z"
}
```

**Constraints**:
- `id` must be unique within the active clocks array
- `cityId` must reference a valid city from the cities database
- `isDefault = true` clocks cannot be removed (FR-016)
- `currentTime` is always a JavaScript Date object in UTC (display timezone handled by rendering)

**Lifecycle**:
1. **Creation**:
   - Default clocks (NYC, London, Tokyo) created on app initialization
   - User-added clocks created via CitySelector
2. **Updates**:
   - `currentTime` updated every second in real-time mode
   - `currentTime` updated by scroll adjustment in manual mode
3. **Deletion**:
   - Only clocks with `isDefault = false` can be removed
   - Removed via delete button click (FR-015)

**State Management**:
- Stored in a global `clocks` array in application state
- Persisted to localStorage on add/remove (for session continuity)
- Loaded from localStorage on app initialization (if available)

---

### 3. TimeState

Represents the global time display mode across all clocks.

**Fields**:
| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `mode` | string (enum) | Yes | "realtime" or "manual" | Must be one of the two values |
| `baseTime` | Date | Yes | Reference timestamp for calculations | Valid Date object |
| `offset` | number | Yes | Minutes offset from baseTime (manual mode only) | Integer, can be negative |

**Example (Real-time mode)**:
```json
{
  "mode": "realtime",
  "baseTime": "2026-01-15T14:30:00.000Z",
  "offset": 0
}
```

**Example (Manual mode - 2 hours ahead)**:
```json
{
  "mode": "manual",
  "baseTime": "2026-01-15T14:30:00.000Z",
  "offset": 120
}
```

**Constraints**:
- `mode` toggles between "realtime" (clocks show current time) and "manual" (user-adjusted time)
- `baseTime` is set when entering manual mode (frozen reference point)
- `offset` increments/decrements by 15 minutes per scroll action (FR-007, FR-008)

**State Transitions**:
```
[realtime] ──(user scrolls on clock)──> [manual]
           <──(user clicks reset)───────
```

**Behavior**:
- **realtime mode**: All clocks update every second based on `new Date()`
- **manual mode**: All clocks display `baseTime + offset` converted to their respective timezones
- Offset changes via scroll events (`offset += 15` for scroll up, `offset -= 15` for scroll down)
- Reset button sets mode back to "realtime" and clears offset

---

## Relationships

```
┌─────────────┐
│   City      │ (static database, 50+ entries)
│  (cities.   │
│   json)     │
└──────┬──────┘
       │ 1:1 (at runtime, due to duplicate prevention)
       │
       ▼
┌─────────────┐         ┌─────────────┐
│   Clock     │ *     1 │  TimeState  │ (singleton)
│  (runtime   │◄────────┤  (global    │
│   array)    │         │   mode)     │
└─────────────┘         └─────────────┘
```

- **City → Clock**: Each clock references one city via `cityId`
- **TimeState → Clocks**: Global time state affects how all clocks compute display time
- **localStorage**: Persists array of `{ cityId, isDefault }` for user-added clocks (not full Clock objects)

---

## Validation Rules

### On City Selection (Add Clock)
1. Check if `cityId` already exists in active clocks array (FR-011 - prevent duplicates)
2. If duplicate: Show user feedback message (e.g., "City already added")
3. If valid: Create new Clock instance with unique `id`, `isDefault = false`

### On Clock Removal (Delete Button)
1. Check `clock.isDefault === false` (FR-016 - cannot remove defaults)
2. If default clock: Disable delete button / no-op on click
3. If user-added: Remove from clocks array, update localStorage

### On Scroll Adjustment
1. Transition `TimeState.mode` from "realtime" to "manual"
2. Set `TimeState.baseTime` to current moment (if not already in manual mode)
3. Increment/decrement `TimeState.offset` by 15 minutes
4. Recalculate all `clock.currentTime` as `baseTime + offset` in respective timezones

### On Reset to Current Time
1. Set `TimeState.mode = "realtime"`
2. Reset `TimeState.offset = 0`
3. Resume real-time updates (every second)

---

## Data Flow

### Initialization (Page Load)
```
1. Load cities from cities.json → populate City database
2. Load saved clocks from localStorage (if exists)
3. If no saved clocks → create default clocks (NYC, London, Tokyo)
4. Initialize TimeState in "realtime" mode
5. Start timer: update all clock.currentTime every 1000ms
```

### Add Clock Flow
```
User clicks + button
  → Open CitySelector
  → User types/filters cities
  → User selects city
  → Validate: cityId not in active clocks
  → Create Clock { cityId, isDefault: false }
  → Add to clocks array
  → Save to localStorage
  → Render new clock in UI
```

### Scroll Adjustment Flow
```
User scrolls on any clock
  → Capture scroll direction (up/down)
  → If mode == "realtime" → switch to "manual", set baseTime
  → Update offset (+15 or -15 minutes)
  → Recalculate all clock.currentTime with new offset
  → Re-render all clocks (synchronized update)
```

### Delete Clock Flow
```
User clicks delete button on clock
  → Check clock.isDefault
  → If true → no-op (button should be disabled)
  → If false → remove from clocks array
  → Update localStorage
  → Remove clock from UI
```

---

## Storage Strategy

### localStorage Schema
```json
{
  "world-clock-cities": ["new_york", "london", "tokyo", "paris", "singapore"]
}
```

**Rationale**: Store only `cityId` array, not full Clock objects
- Simpler: No need to serialize/deserialize Date objects
- Smaller: Just IDs, not full clock state
- Rebuild: On load, reconstruct Clock objects from City database + saved IDs

**Key**: `"world-clock-cities"`
**Value**: Array of `cityId` strings (includes defaults + user-added)

---

## Timezone Handling

**Approach**: Use browser's built-in `Intl.DateTimeFormat` API

**Example**:
```javascript
const date = new Date(); // UTC timestamp
const formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric'
});
const nyTime = formatter.format(date); // "2:30:45 PM"
```

**Benefits**:
- No external library needed (luxon, moment, date-fns)
- Handles DST automatically
- Works with all IANA timezone identifiers
- Aligns with Simplicity principle

**DST Handling** (FR-013):
- `Intl.DateTimeFormat` automatically adjusts for daylight saving time
- City's `utcOffset` shows both standard/daylight offsets for user reference
- No manual DST logic required

---

## Performance Considerations

### Constraints (from spec)
- Support up to 15 simultaneous clocks (SC-006)
- <100ms lag for scroll synchronization (SC-003)
- 60 fps for clock hand animations

###  Optimizations
1. **Real-time updates**: Use single `setInterval` to update all clocks, not per-clock timers
2. **Scroll synchronization**: Batch update all clocks in single render cycle
3. **Clock rendering**: Use CSS `transform: rotate()` for smooth 60fps hand animations
4. **Search filtering**: Debounce city search input (300ms) to avoid excessive re-renders

---

## Summary

This data model supports all functional requirements while adhering to the Simplicity principle:
- **3 entities**: City (static), Clock (runtime), TimeState (singleton)
- **Minimal storage**: localStorage holds only city IDs, not full state
- **No backend**: All data client-side, no API calls
- **Standard APIs**: Uses `Intl.DateTimeFormat` for timezones, no external libs
- **Clear lifecycle**: Well-defined creation, update, deletion flows
- **Validation**: Duplicate prevention, default clock protection, timezone accuracy

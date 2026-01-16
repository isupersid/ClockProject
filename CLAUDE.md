# ClockProject Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-01-15

## Active Technologies
- TypeScript 5.x (strict mode enabled - see research.md) + Vanilla TypeScript (no UI framework), Vite (bundler with native TS support), Intl.DateTimeFormat (browser API for timezones) (001-world-clock)
- Browser localStorage for user preferences (added cities); no backend database required (001-world-clock)
- TypeScript 5.x (strict mode enabled) + Vite (bundler with native TS support) (002-fix-clock-markers)
- Browser localStorage (not affected by this bugfix) (002-fix-clock-markers)

- JavaScript ES6+ (plain JavaScript, no TypeScript - see research.md) + Vanilla JavaScript (no UI framework), Vite (bundler), Intl.DateTimeFormat (browser API for timezones) (001-world-clock)

## Project Structure

```text
backend/
frontend/
tests/
```

## Commands

npm test; npm run lint

## Code Style

JavaScript ES6+ (plain JavaScript, no TypeScript - see research.md): Follow standard conventions

## Recent Changes
- 002-fix-clock-markers: Added TypeScript 5.x (strict mode enabled) + Vite (bundler with native TS support)
- 001-world-clock: Added TypeScript 5.x (strict mode enabled - see research.md) + Vanilla TypeScript (no UI framework), Vite (bundler with native TS support), Intl.DateTimeFormat (browser API for timezones)

- 001-world-clock: Added JavaScript ES6+ (plain JavaScript, no TypeScript - see research.md) + Vanilla JavaScript (no UI framework), Vite (bundler), Intl.DateTimeFormat (browser API for timezones)

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->

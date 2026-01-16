# Implementation Plan: World Clock Website

**Branch**: `001-world-clock` | **Date**: 2026-01-15 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/001-world-clock/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a web application that displays analog clocks for multiple world cities with real-time timezone synchronization. Core features include: (1) default clocks for New York, London, Tokyo on page load, (2) ability to add custom city clocks via searchable selector, (3) interactive time adjustment via mouse scroll with synchronized updates across all clocks. The application emphasizes simplicity with no backend required, leveraging browser timezone APIs and client-side rendering for immediate usability.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode enabled - see research.md)
**Primary Dependencies**: Vanilla TypeScript (no UI framework), Vite (bundler with native TS support), Intl.DateTimeFormat (browser API for timezones)
**Storage**: Browser localStorage for user preferences (added cities); no backend database required
**Testing**: Vitest (unit/integration), Playwright (acceptance/E2E tests)
**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)
**Project Type**: Single-page web application (frontend only)
**Performance Goals**: <100ms lag for time adjustment synchronization, <5 second initial page load, 60 fps for smooth clock hand animations
**Constraints**: Client-side only (no backend), supports up to 15 concurrent clocks without degradation, responsive design for desktop/tablet/mobile
**Scale/Scope**: Single-user browser application, 50+ cities in database, session-based state (localStorage for persistence)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I: Test-First Development (NON-NEGOTIABLE)

**Status**: ✅ PASS (with plan)

**Requirements**:
- Unit tests for timezone calculations, clock state management, time adjustment logic
- Integration tests for clock synchronization, city add/remove flows
- Contract tests for city data structure and timezone offset calculations
- Acceptance tests mapping to all 3 user stories

**Test Coverage Plan**:
- User Story 1 (P1): Acceptance tests for default clock rendering, real-time updates
- User Story 2 (P2): Acceptance tests for add city flow, search/filter, delete clock
- User Story 3 (P3): Acceptance tests for scroll adjustment, synchronization, reset

**Gate**: Tests must be written and approved before implementation begins (per constitution workflow)

### Principle II: Simplicity & YAGNI

**Status**: ✅ PASS

**Adherence**:
- No backend/API - client-side only using browser timezone APIs
- No authentication or user accounts - session-based localStorage only
- No premature abstractions - simple state management for clocks array
- No framework lock-in needed - can use vanilla JS or lightweight library
- 3 default clocks hardcoded (NYC, London, Tokyo) - no configuration system
- 15-minute time increment hardcoded - no adjustable granularity

**Simplicity Wins**:
- Using browser's native `Intl.DateTimeFormat` for timezone handling (no external timezone library unless research shows it's insufficient)
- SVG or Canvas for analog clock rendering (simple, performant)
- No complex state management library needed - component-local state or simple global store
- No build complexity - standard bundler (Vite or similar)

### Principle III: Clear Documentation

**Status**: ✅ PASS (planned)

**Documentation Deliverables**:
- quickstart.md: Step-by-step guide for running locally and using the app
- Code comments for timezone calculation functions
- README with setup instructions and architecture overview
- This plan.md serves as technical specification

**Gate**: Documentation must be completed before feature is considered "done"

### Overall Constitution Compliance

**Result**: ✅ ALL GATES PASS

No violations detected. Design adheres to all three core principles:
1. Test-first workflow planned with comprehensive coverage
2. Maximally simple architecture (client-only, no unnecessary abstractions)
3. Documentation plan in place

**Post-Design Re-evaluation** (After Phase 1):

**Principle I - Test-First Development**: ✅ PASS
- data-model.md defines clear entities (City, Clock, TimeState) with validation rules
- contracts/city-data.schema.json provides testable contract for city data structure
- Test strategy documented: unit tests (services), integration tests (synchronization), acceptance tests (user stories)
- All functional requirements (FR-001 through FR-016) are testable and mapped to data model

**Principle II - Simplicity & YAGNI**: ✅ PASS
- Research decisions (research.md) chose minimal tech stack: vanilla JS, no framework, built-in browser APIs
- Data model uses 3 simple entities, no over-abstraction
- localStorage strategy stores only city IDs (not full state), rebuild on load
- No external timezone libraries - using Intl.DateTimeFormat (browser native)
- Vite for bundling only, no complex build pipeline

**Principle III - Clear Documentation**: ✅ PASS
- quickstart.md provides comprehensive user and developer guides
- data-model.md documents all entities, relationships, validation rules, state transitions
- contracts/ folder contains JSON schema for city data validation
- All artifacts aligned: spec → plan → data-model → contracts → quickstart

**Final Gate Status**: ✅ ALL CONSTITUTIONAL REQUIREMENTS MET - Ready for `/speckit.tasks`

## Project Structure

### Documentation (this feature)

```text
specs/001-world-clock/
├── spec.md              # Feature specification (already created)
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── city-data.schema.json
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Single-page web application structure (TypeScript)
src/
├── components/         # UI components
│   ├── Clock.ts       # Analog clock component
│   ├── CitySelector.ts # City picker interface
│   └── ClockGrid.ts   # Layout container for multiple clocks
├── services/          # Business logic
│   ├── timeService.ts # Timezone calculations and time adjustment
│   └── cityService.ts # City database and search/filter
├── types/             # TypeScript type definitions
│   ├── City.ts        # City interface
│   ├── Clock.ts       # Clock interface
│   └── TimeState.ts   # TimeState interface
├── data/
│   └── cities.json    # 50+ cities with timezone info
├── utils/
│   └── storage.ts     # localStorage helpers
├── styles/            # CSS/styling
│   └── main.css
└── main.ts            # Application entry point

tests/
├── unit/
│   ├── timeService.test.ts
│   └── cityService.test.ts
├── integration/
│   ├── clockSync.test.ts
│   └── cityManagement.test.ts
└── acceptance/
    ├── userStory1.test.ts  # View default clocks
    ├── userStory2.test.ts  # Add/remove cities
    └── userStory3.test.ts  # Time adjustment

public/
├── index.html         # Main HTML entry
└── favicon.ico

# Build/config files (root)
package.json
tsconfig.json          # TypeScript configuration (strict mode)
vite.config.ts         # Vite config with TS support
.gitignore
README.md
```

**Structure Decision**: Single-page web application structure chosen because this is a frontend-only feature with no backend. The `src/` directory follows standard component-service separation with TypeScript:
- `components/` for UI rendering (.ts files)
- `services/` for business logic (timezone math, city management)
- `types/` for TypeScript interfaces and type definitions (City, Clock, TimeState)
- `data/` for static city/timezone database (JSON)
- `tests/` mirrors src structure with unit, integration, and acceptance test layers (.ts files)

This structure supports the constitution's simplicity principle while enabling clear test organization required by Test-First Development principle. TypeScript provides type safety without adding architectural complexity.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations - table intentionally left empty. All constitution gates pass.

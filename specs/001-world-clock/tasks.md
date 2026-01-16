# Tasks: World Clock Website

**Input**: Design documents from `specs/001-world-clock/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: This project follows Test-First Development (NON-NEGOTIABLE per constitution). All tests MUST be written and approved before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single-page web app**: `src/`, `tests/` at repository root
- **TypeScript**: All source files use `.ts` extension
- **Paths** shown below follow plan.md structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize TypeScript project with package.json (dependencies: typescript, vite, vitest, @playwright/test)
- [x] T002 Create tsconfig.json with strict mode enabled
- [x] T003 Create vite.config.ts with TypeScript support
- [x] T004 [P] Create project directory structure (src/, tests/, public/)
- [x] T005 [P] Create src/types/ subdirectory for type definitions
- [x] T006 [P] Create src/components/ subdirectory
- [x] T007 [P] Create src/services/ subdirectory
- [x] T008 [P] Create src/utils/ subdirectory
- [x] T009 [P] Create src/data/ subdirectory
- [x] T010 [P] Create src/styles/ subdirectory
- [x] T011 [P] Create tests/unit/ subdirectory
- [x] T012 [P] Create tests/integration/ subdirectory
- [x] T013 [P] Create tests/acceptance/ subdirectory
- [x] T014 Create public/index.html with app root element
- [x] T015 Create .gitignore file (node_modules, dist, .env)
- [x] T016 Install all dependencies via npm install

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T017 [P] Create City interface in src/types/City.ts (id, name, timezone, utcOffset, country)
- [x] T018 [P] Create Clock interface in src/types/Clock.ts (id, cityId, isDefault, currentTime)
- [x] T019 [P] Create TimeState interface in src/types/TimeState.ts (mode: "realtime" | "manual", baseTime, offset)
- [x] T020 Create cities.json database in src/data/cities.json with 50+ cities (NYC, London, Tokyo + 47 others)
- [x] T021 Create base CSS in src/styles/main.css (reset, variables, responsive grid)
- [x] T022 Create localStorage utility functions in src/utils/storage.ts (save/load city IDs)
- [x] T023 Create application entry point in src/main.ts (app initialization, root rendering)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Default Clocks (Priority: P1) 🎯 MVP

**Goal**: Users can immediately view times for New York, London, and Tokyo on page load

**Independent Test**: Load website → see 3 clocks showing current times in different timezones

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation (Constitution requirement)**

- [x] T024 [P] [US1] Write acceptance test for default clock rendering in tests/acceptance/userStory1.test.ts (verify 3 clocks appear)
- [x] T025 [P] [US1] Write acceptance test for clock display format in tests/acceptance/userStory1.test.ts (verify city names and clock faces)
- [x] T026 [P] [US1] Write acceptance test for real-time updates in tests/acceptance/userStory1.test.ts (verify clocks tick every second)
- [x] T027 [P] [US1] Write unit test for timezone formatting in tests/unit/timeService.test.ts (test Intl.DateTimeFormat for NYC/London/Tokyo)
- [x] T028 [P] [US1] Write unit test for default clock initialization in tests/unit/cityService.test.ts (test creating 3 default clocks)

**User Approval Gate**: Review and approve all US1 tests before proceeding with implementation

### Implementation for User Story 1

- [x] T029 [P] [US1] Implement timeService.ts in src/services/timeService.ts (getCurrentTime, formatTime, calculateTimezoneTime functions)
- [x] T030 [P] [US1] Implement cityService.ts in src/services/cityService.ts (loadCities, getDefaultCities, getCityById functions)
- [x] T031 [US1] Create Clock component in src/components/Clock.ts (render analog clock SVG with hour/minute/second hands)
- [x] T032 [US1] Add CSS for Clock component in src/styles/main.css (analog clock styling, hand rotations, responsive sizing)
- [x] T033 [US1] Create ClockGrid component in src/components/ClockGrid.ts (layout multiple clocks in responsive grid)
- [x] T034 [US1] Implement real-time update logic in src/main.ts (setInterval to update all clocks every 1000ms)
- [x] T035 [US1] Initialize default clocks in src/main.ts (create 3 Clock instances for NYC/London/Tokyo on page load)
- [x] T036 [US1] Verify all US1 tests pass (run npm test and npm run test:e2e, confirm green)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Add Custom Cities (Priority: P2)

**Goal**: Users can add clocks for cities they care about and remove clocks they've added

**Independent Test**: Click + button → search for city → see new clock appear → click delete → clock removed

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T037 [P] [US2] Write acceptance test for + button and city selector in tests/acceptance/userStory2.test.ts (verify selector opens)
- [x] T038 [P] [US2] Write acceptance test for adding city in tests/acceptance/userStory2.test.ts (select city → new clock appears)
- [x] T039 [P] [US2] Write acceptance test for city search/filter in tests/acceptance/userStory2.test.ts (type "paris" → see Paris in list)
- [x] T040 [P] [US2] Write acceptance test for delete button in tests/acceptance/userStory2.test.ts (click delete → clock removed)
- [x] T041 [P] [US2] Write unit test for duplicate prevention in tests/unit/cityService.test.ts (attempt to add existing city)
- [x] T042 [P] [US2] Write unit test for localStorage persistence in tests/unit/storage.test.ts (save/load city IDs)
- [x] T043 [P] [US2] Write integration test for add/remove flow in tests/integration/cityManagement.test.ts (full add → persist → remove cycle)

**User Approval Gate**: Review and approve all US2 tests before proceeding with implementation

### Implementation for User Story 2

- [x] T044 [P] [US2] Add city search/filter function to src/services/cityService.ts (filterCities by name/country)
- [x] T045 [P] [US2] Add duplicate check function to src/services/cityService.ts (isCityAlreadyAdded)
- [x] T046 [P] [US2] Add addClock function to src/services/cityService.ts (create Clock instance, validate no duplicate)
- [x] T047 [P] [US2] Add removeClock function to src/services/cityService.ts (remove from array if not default)
- [x] T048 [US2] Create CitySelector component in src/components/CitySelector.ts (modal/dropdown with search input, city list)
- [x] T049 [US2] Add CSS for CitySelector in src/styles/main.css (modal styling, search input, list items, hover states)
- [x] T050 [US2] Add delete button to Clock component in src/components/Clock.ts (show only for isDefault=false clocks)
- [x] T051 [US2] Add CSS for delete button in src/styles/main.css (X icon, hover effect, positioning)
- [x] T052 [US2] Implement + button in src/main.ts (open CitySelector on click)
- [x] T053 [US2] Integrate cityService add/remove with UI updates in src/main.ts (add → render new clock, remove → remove from DOM)
- [x] T054 [US2] Implement localStorage save/load in src/main.ts (save on add/remove, load on init)
- [x] T055 [US2] Verify all US2 tests pass (run npm test and npm run test:e2e, confirm green)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Adjust Time Across All Clocks (Priority: P3)

**Goal**: Users can scroll on any clock to adjust time and see synchronized changes across all clocks

**Independent Test**: Scroll up on clock → all clocks move forward 15min → scroll down → all clocks move back → click reset → return to real-time

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T056 [P] [US3] Write acceptance test for scroll up in tests/acceptance/userStory3.test.ts (scroll → time advances 15min on all clocks)
- [x] T057 [P] [US3] Write acceptance test for scroll down in tests/acceptance/userStory3.test.ts (scroll → time rewinds 15min on all clocks)
- [x] T058 [P] [US3] Write acceptance test for time synchronization in tests/acceptance/userStory3.test.ts (adjust NYC → verify London/Tokyo sync)
- [x] T059 [P] [US3] Write acceptance test for reset button in tests/acceptance/userStory3.test.ts (reset → clocks return to current time)
- [x] T060 [P] [US3] Write unit test for offset calculations in tests/unit/timeService.test.ts (baseTime + offset in minutes)
- [x] T061 [P] [US3] Write unit test for mode transitions in tests/unit/timeService.test.ts (realtime → manual → realtime)
- [x] T062 [P] [US3] Write integration test for synchronized updates in tests/integration/clockSync.test.ts (scroll one clock → all update)

**User Approval Gate**: Review and approve all US3 tests before proceeding with implementation

### Implementation for User Story 3

- [x] T063 [P] [US3] Add TimeState management to src/services/timeService.ts (initTimeState, setManualMode, setRealtimeMode)
- [x] T064 [P] [US3] Add scroll offset functions to src/services/timeService.ts (incrementOffset, decrementOffset by 15 minutes)
- [x] T065 [P] [US3] Add adjusted time calculation to src/services/timeService.ts (calculateAdjustedTime using baseTime + offset)
- [x] T066 [US3] Implement scroll event handlers in src/components/Clock.ts (capture wheel event, determine up/down)
- [x] T067 [US3] Update clock rendering to use TimeState in src/components/Clock.ts (switch between realtime/manual display)
- [x] T068 [US3] Create Reset button component in src/main.ts (button to call setRealtimeMode)
- [x] T069 [US3] Add CSS for Reset button in src/styles/main.css (prominent button styling, "Reset to Now" label)
- [x] T070 [US3] Implement synchronized clock updates in src/main.ts (when TimeState changes, re-render all clocks)
- [x] T071 [US3] Handle edge case: smooth rapid scrolling in src/services/timeService.ts (debounce or throttle if needed)
- [x] T072 [US3] Verify all US3 tests pass (run npm test and npm run test:e2e, confirm green)

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T073 [P] Add responsive CSS media queries in src/styles/main.css (mobile/tablet/desktop breakpoints)
- [x] T074 [P] Add loading state handling in src/main.ts (show loading spinner while cities.json loads)
- [x] T075 [P] Add error handling for invalid timezone data in src/services/timeService.ts
- [x] T076 [P] Add keyboard accessibility to CitySelector in src/components/CitySelector.ts (arrow keys, enter to select)
- [x] T077 [P] Add ARIA labels for screen readers in src/components/Clock.ts
- [x] T078 [P] Optimize clock hand animations in src/styles/main.css (CSS transform performance, will-change hints)
- [x] T079 [P] Add visual feedback for duplicate city attempts in src/components/CitySelector.ts (toast or inline message)
- [x] T080 [P] Add favicon and meta tags in public/index.html
- [x] T081 Create README.md with setup instructions and architecture overview
- [x] T082 Run final validation: all tests pass, quickstart.md instructions work, constitution compliance verified

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on US1 (but naturally builds on Clock component)
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on US1/US2 (but enhances existing clocks)

### Within Each User Story

**CRITICAL - Test-First Development (Constitution):**
1. **Tests MUST be written first** (Txx4-Txx8 range for each story)
2. **Tests MUST fail** initially (red state)
3. **Tests MUST be approved** by stakeholders before implementation begins
4. **Only then implement** (Txx9+ range for each story)
5. **Verify tests pass** (green state) - final task of each story phase

**Implementation Order (after tests approved)**:
- TypeScript type definitions → Services → Components → Integration
- Core logic before UI
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- **Test writing**: All tests for a story marked [P] can be written in parallel
- Once Foundational phase completes, different team members can work on different user stories in parallel
- **IMPORTANT**: Tests must be written in parallel, approved, THEN implementation happens

---

## Parallel Example: User Story 1

```bash
# Step 1: Write all tests in parallel (MUST HAPPEN FIRST)
Task T024: "Write acceptance test for default clock rendering"
Task T025: "Write acceptance test for clock display format"
Task T026: "Write acceptance test for real-time updates"
Task T027: "Write unit test for timezone formatting"
Task T028: "Write unit test for default clock initialization"

# Step 2: Get user approval for tests (GATE)
# Review tests, ensure they fail (red state)

# Step 3: Implement in parallel where possible
Task T029: "Implement timeService.ts"
Task T030: "Implement cityService.ts"

# Step 4: Sequential implementation
Task T031: "Create Clock component" (depends on services)
Task T032: "Add CSS for Clock component"
Task T033: "Create ClockGrid component"
Task T034: "Implement real-time update logic"
Task T035: "Initialize default clocks"

# Step 5: Verify tests pass (MUST BE GREEN)
Task T036: "Verify all US1 tests pass"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. **Write US1 tests** (T024-T028) → **Get approval** → **Implement US1** (T029-T035) → **Verify tests pass** (T036)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. **US1**: Write tests → Approve → Implement → Verify → Deploy/Demo (MVP!)
3. **US2**: Write tests → Approve → Implement → Verify → Deploy/Demo
4. **US3**: Write tests → Approve → Implement → Verify → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: Write US1 tests → Get approval → Implement US1
   - Developer B: Write US2 tests → Get approval → Implement US2
   - Developer C: Write US3 tests → Get approval → Implement US3
3. Stories complete and integrate independently

**CRITICAL**: Each developer must write tests first, get approval, then implement (constitution requirement)

---

## Notes

- **[P]** tasks = different files, no dependencies
- **[Story]** label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- **Verify tests fail before implementing** (red-green-refactor cycle)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- **Constitution compliance**: Test-First Development is NON-NEGOTIABLE
- All source files use **.ts** extension (TypeScript)
- Vite handles TypeScript compilation automatically (no separate tsc build step)

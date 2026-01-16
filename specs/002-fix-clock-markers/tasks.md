# Tasks: Fix Clock Face Marker Positioning

**Feature Branch**: `002-fix-clock-markers`
**Input**: Design documents from `/specs/002-fix-clock-markers/`
**Prerequisites**: plan.md (required), spec.md (required), research.md (complete), quickstart.md (complete)

**Test-First Development**: Per constitution Principle I, all tests MUST be written first and verified to fail before implementation.

**Organization**: Tasks organized by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[US1]**: User Story 1 - View Properly Distributed Clock Markers
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify existing project setup is sufficient for bugfix

- [x] T001 Verify Vitest is configured and tests directory structure exists at `tests/unit/` and `tests/integration/`
- [x] T002 [P] Verify TypeScript compilation works with `npm run build`
- [ ] T003 [P] Verify dev server runs with `npm run dev` and displays clocks

**Checkpoint**: Development environment ready for test-first implementation

---

## Phase 2: User Story 1 - View Properly Distributed Clock Markers (Priority: P1) 🎯

**Goal**: Fix the bug where all 12 hour markers are stacked at 12 o'clock position instead of being evenly distributed around the clock face perimeter at 30-degree intervals.

**Independent Test**: Open the application and verify all 12 hour markers are visible and positioned in a circular pattern around each clock face (at positions 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 o'clock).

### Tests for User Story 1 (TDD - Write First) ⚠️

> **CRITICAL**: Write these tests FIRST, ensure they FAIL before implementation

- [x] T004 [P] [US1] Create unit test file `tests/unit/Clock.test.ts` with test suite structure for Clock component
- [x] T005 [P] [US1] Write unit test "should create 12 clock markers" in `tests/unit/Clock.test.ts` to verify createClock() generates exactly 12 marker elements with class 'clock-marker'
- [x] T006 [P] [US1] Write unit test "should apply correct rotation angles to markers" in `tests/unit/Clock.test.ts` to verify each marker has transform containing rotate(0deg), rotate(30deg), rotate(60deg), ..., rotate(330deg)
- [x] T007 [P] [US1] Write unit test "should apply proper translate transform to markers" in `tests/unit/Clock.test.ts` to verify each marker transform starts with translate(-50%, 0)
- [x] T008 [US1] Create or update integration test file `tests/integration/ClockGrid.test.ts` with visual verification test suite
- [x] T009 [US1] Write integration test "should render markers distributed around clock face" in `tests/integration/ClockGrid.test.ts` to verify markers are not stacked by checking computed positions of all 12 markers
- [x] T010 [US1] Run test suite with `npm test` and verify all new tests FAIL (markers currently stacked) - document failure output
- [x] T011 [US1] Commit failing tests to git with message "test: add failing tests for clock marker positioning bug (TDD red phase)"

**Checkpoint**: All tests written and verified to fail - ready for implementation (TDD red phase complete)

### Implementation for User Story 1 (TDD - Green Phase)

- [x] T012 [US1] Update CSS marker positioning in `src/styles/main.css` lines 209-216: Add `top: 0;` to `.clock-marker` rule to position markers at top edge of clock face
- [x] T013 [US1] Update CSS transform-origin in `src/styles/main.css` lines 209-216: Keep or verify `transform-origin: center bottom;` is set correctly for rotation around marker bottom
- [x] T014 [US1] Update JavaScript marker transform in `src/components/Clock.ts` line 58: Change from `translateX(-50%) rotate(${i * 30}deg)` to `translate(-50%, 0) rotate(${i * 30}deg)`
- [x] T015 [US1] Add inline code comment above line 58 in `src/components/Clock.ts` explaining the transform: "Center marker horizontally, then rotate around its bottom point (clock center)"
- [x] T016 [US1] Run test suite with `npm test` and verify all tests now PASS (markers distributed correctly)
- [x] T017 [US1] Start dev server with `npm run dev` and perform visual inspection per quickstart.md Quick Verification section to confirm markers are distributed
- [x] T018 [US1] Commit implementation changes to git with message "fix: correct clock marker positioning to distribute around clock face"

**Checkpoint**: All tests passing, visual inspection confirms fix - User Story 1 complete (TDD green phase)

### Visual Verification & Cross-Browser Testing (TDD - Refactor Phase)

- [x] T019 [US1] Perform detailed visual verification per `specs/002-fix-clock-markers/quickstart.md` section "Detailed Verification" (10-minute checklist)
- [x] T020 [P] [US1] Test marker positioning at desktop viewport (≥992px) - resize browser and verify markers remain distributed
- [x] T021 [P] [US1] Test marker positioning at tablet viewport (576px-991px) - resize to 768px and verify markers remain distributed
- [x] T022 [P] [US1] Test marker positioning at mobile viewport (≤575px) - resize to 375px and verify markers remain distributed
- [x] T023 [P] [US1] Cross-browser test in Chrome - open application and verify marker distribution matches expected result
- [x] T024 [P] [US1] Cross-browser test in Firefox - open application and verify marker distribution matches expected result
- [x] T025 [P] [US1] Cross-browser test in Safari or Edge - open application and verify marker distribution matches expected result
- [x] T026 [US1] Test multiple clock instances - add 3-5 clocks and verify all display markers correctly
- [x] T027 [US1] Test clock deletion and re-creation - add clock, verify markers, delete, re-add, verify markers still correct
- [x] T028 [US1] Verify no regression in clock hands - confirm hour, minute, second hands still rotate correctly and point to proper markers

**Checkpoint**: Visual verification complete across all browsers and viewpoints - fix validated

### Regression Testing & Edge Cases

- [x] T029 [US1] Verify FR-007: Clock hands continue to function correctly - watch clock for 1 minute, verify second hand sweeps smoothly
- [x] T030 [US1] Verify FR-008: Visual appearance unchanged except positioning - compare marker size, color, style with pre-fix screenshots (should be identical except position)
- [x] T031 [US1] Test edge case: Multiple clocks simultaneously (5+ instances) - verify all maintain correct marker positioning
- [x] T032 [US1] Test edge case: Clock container resize - manually resize window while observing clocks, verify markers stay distributed
- [x] T033 [US1] Run performance check - open DevTools Performance tab, record 10 seconds, verify no frame drops or layout thrashing
- [x] T034 [US1] Check browser console for errors or warnings - should be clean with no new errors introduced

**Checkpoint**: All edge cases verified, no regressions detected - User Story 1 fully validated

---

## Phase 3: Documentation & Polish

**Purpose**: Update documentation and ensure code quality

- [ ] T035 [P] Update `specs/002-fix-clock-markers/plan.md` if implementation approach differed from planned approach - document any variations
- [ ] T036 [P] Review code comments in `src/components/Clock.ts` - ensure transform calculation is clearly explained
- [ ] T037 Take before/after screenshots per quickstart.md for PR description - capture stacked vs distributed markers
- [ ] T038 Run full test suite with `npm test` - verify all existing tests still pass (no regressions)
- [ ] T039 Run linting with `npm run lint` - fix any style violations introduced by changes
- [ ] T040 Run production build with `npm run build` - verify build succeeds without errors
- [ ] T041 Create commit for documentation updates with message "docs: add screenshots and update plan with implementation notes"
- [ ] T042 Review all changes with `git diff` - ensure only necessary files modified (Clock.ts, main.css, test files)

**Checkpoint**: All documentation updated, code quality verified - ready for pull request

---

## Phase 4: Pull Request Preparation

**Purpose**: Prepare changes for code review

- [ ] T043 Write PR title: "fix: distribute clock markers around face (fixes stacking bug)"
- [ ] T044 Write PR description including: bug description, root cause, solution approach, files changed, testing performed, before/after screenshots
- [ ] T045 Add PR checklist: tests pass, linting passes, build succeeds, visual verification complete, cross-browser tested, no regressions
- [ ] T046 Tag PR with labels: "bugfix", "visual", "tested"
- [ ] T047 Create pull request from branch `002-fix-clock-markers` to main branch
- [ ] T048 Request code review from team member per constitution code review process

**Checkpoint**: Pull request created and ready for review

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **User Story 1 Tests (Phase 2, T004-T011)**: Depends on Phase 1 completion - MUST complete before implementation
- **User Story 1 Implementation (Phase 2, T012-T018)**: Depends on tests being written and failing (T004-T011 complete)
- **Visual Verification (Phase 2, T019-T028)**: Depends on implementation completion (T012-T018)
- **Regression Testing (Phase 2, T029-T034)**: Depends on visual verification (T019-T028)
- **Documentation (Phase 3)**: Depends on User Story 1 being fully validated (Phase 2 complete)
- **Pull Request (Phase 4)**: Depends on documentation updates (Phase 3 complete)

### Test-First Development Workflow (Constitution Principle I)

**CRITICAL - Follow this exact order**:

1. **RED Phase** (T004-T011): Write tests first, verify they fail
2. **GREEN Phase** (T012-T018): Implement minimal fix to make tests pass
3. **REFACTOR Phase** (T019-T034): Verify, validate, test edge cases, ensure no regressions

**DO NOT** skip RED phase - tests must fail before implementation begins.

### Within User Story 1

1. **Tests First** (T004-T011): All test tasks marked [P] can run in parallel, but T010-T011 must run last (verify failures)
2. **Implementation** (T012-T018): T012-T013 can run in parallel (CSS changes), T014-T015 sequential (JavaScript changes with comment), T016-T018 sequential (verify and commit)
3. **Visual Verification** (T019-T028): T020-T025 can all run in parallel (different browsers/viewports), rest sequential
4. **Regression Testing** (T029-T034): T029-T030 can run in parallel, rest sequential

### Parallel Opportunities

**Phase 1 (Setup)**:
- T002 and T003 can run in parallel

**Phase 2 - Test Writing**:
- T004, T005, T006, T007 can all run in parallel (different test cases)
- T008 and T009 can run in parallel with T004-T007

**Phase 2 - Implementation**:
- T012 and T013 can run in parallel (both CSS changes in same file, but logically independent)

**Phase 2 - Visual Verification**:
- T020, T021, T022 can all run in parallel (different viewport sizes)
- T023, T024, T025 can all run in parallel (different browsers)

**Phase 2 - Regression Testing**:
- T029 and T030 can run in parallel

**Phase 3 (Documentation)**:
- T035 and T036 can run in parallel

---

## Parallel Example: Test Writing Phase

```bash
# Launch all unit test writing tasks together:
Task: "Write unit test 'should create 12 clock markers' in tests/unit/Clock.test.ts"
Task: "Write unit test 'should apply correct rotation angles' in tests/unit/Clock.test.ts"
Task: "Write unit test 'should apply proper translate transform' in tests/unit/Clock.test.ts"
Task: "Write integration test 'should render markers distributed' in tests/integration/ClockGrid.test.ts"

# Then sequentially:
Task: "Run test suite and verify all tests FAIL"
Task: "Commit failing tests with TDD red phase message"
```

---

## Implementation Strategy

### Test-Driven Development (Per Constitution)

1. **Phase 1: Setup** - Verify environment ready
2. **Phase 2: RED** - Write all tests (T004-T011), verify they fail
3. **Phase 2: GREEN** - Implement minimal fix (T012-T018), verify tests pass
4. **Phase 2: REFACTOR** - Verify across browsers/viewports (T019-T034), ensure quality
5. **Phase 3: Document** - Update docs and prepare for review
6. **Phase 4: Review** - Create PR and request code review

### Minimal Viable Fix (MVP)

This bugfix has only one user story (P1), so MVP = complete bugfix:

1. Complete Phase 1: Setup verification
2. Complete Phase 2: Full TDD cycle for User Story 1
3. **VALIDATE**: All tests pass, visual inspection confirms distributed markers
4. Complete Phase 3: Documentation
5. Complete Phase 4: Pull request
6. Deploy/merge

### Stop Points for Validation

- **After T011**: Verify all tests fail (RED phase complete)
- **After T016**: Verify all tests pass (GREEN phase complete)
- **After T018**: Verify visual inspection shows distributed markers
- **After T028**: Verify cross-browser consistency
- **After T034**: Verify no regressions or edge case issues
- **After T042**: Verify code quality and documentation complete

---

## Task Summary

**Total Tasks**: 48 tasks
- Phase 1 (Setup): 3 tasks
- Phase 2 (User Story 1): 31 tasks
  - Tests: 8 tasks (T004-T011)
  - Implementation: 7 tasks (T012-T018)
  - Visual Verification: 10 tasks (T019-T028)
  - Regression Testing: 6 tasks (T029-T034)
- Phase 3 (Documentation): 8 tasks (T035-T042)
- Phase 4 (Pull Request): 6 tasks (T043-T048)

**Parallel Opportunities Identified**: 15 tasks can be run in parallel at various phases

**Independent Test Criteria**: User Story 1 can be fully tested by opening the application and verifying markers are distributed in a circular pattern (not stacked)

**MVP Scope**: Complete bugfix (User Story 1 only) - all 12 markers distributed correctly around clock face

**Test-First Compliance**: ✅ All tests written before implementation (Constitution Principle I)

**Simplicity Compliance**: ✅ Minimal changes (2 files, ~4 lines changed) with no added complexity (Constitution Principle II)

**Documentation Compliance**: ✅ Code comments, quickstart guide, and PR documentation included (Constitution Principle III)

---

## Notes

- **[P] tasks** can run in parallel (different files or independent logic)
- **[US1] label** maps all tasks to User Story 1 for traceability
- **TDD workflow** is mandatory per constitution - tests MUST fail before implementation
- **Each checkpoint** represents a validation point - stop and verify before proceeding
- **Visual verification** is critical for this bugfix - automated tests alone are insufficient
- **Cross-browser testing** ensures consistent rendering per Success Criteria SC-005
- **No regression testing** ensures fix doesn't break existing functionality (clock hands, styling)
- Commit after completing each major phase (tests, implementation, verification)
- All file paths are relative to repository root (`src/`, `tests/`)

---

## Constitution Compliance Verification

✅ **Principle I: Test-First Development**
- Tests written in T004-T011 before implementation in T012-T018
- Tests verified to fail (T010) before implementation begins
- RED → GREEN → REFACTOR cycle explicitly followed

✅ **Principle II: Simplicity & YAGNI**
- Minimal changes: 2 files (Clock.ts, main.css), ~4 lines changed
- No abstractions, no new components, no additional complexity
- Rejected complex alternatives per research.md

✅ **Principle III: Clear Documentation**
- Code comments added (T015)
- Quickstart guide already created and used for verification (T017, T019)
- PR documentation prepared (T044)
- Implementation notes documented (T035)

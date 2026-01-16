# Research: World Clock Website

**Date**: 2026-01-15
**Feature**: World Clock Website
**Purpose**: Resolve technical clarifications from plan.md Technical Context

## Research Areas

### 1. Language Choice: TypeScript vs JavaScript

**Question**: Should we use TypeScript or plain JavaScript for this project?

**Decision**: **TypeScript** (revised per user preference)

**Rationale**:
- **Type safety**: Compile-time type checking prevents bugs before runtime (aligns with Test-First principle - catch errors early)
- **Better IDE support**: Enhanced autocomplete, refactoring, and inline documentation
- **Data model clarity**: Type definitions for City, Clock, TimeState entities make contracts explicit
- **Maintainability**: Self-documenting code through type annotations, easier onboarding
- **Modern tooling**: Vite has built-in TypeScript support, no additional config complexity
- **Real benefit**: Timezone calculations, Date object manipulation, and state management benefit from type safety

**Simplicity Compliance**:
- TypeScript with Vite is simple: just rename `.js` → `.ts`, add `tsconfig.json`
- No separate build step (Vite handles TypeScript natively)
- Type inference reduces boilerplate (don't need to annotate everything)
- Constitution Principle II allows tooling that provides real value without over-engineering

**Alternatives Considered**:
- **Plain JavaScript**: Simpler setup, no compilation
  - Rejected by user: Lacks type safety benefits desired for this project
- **JavaScript with JSDoc**: Middle ground with type hints
  - Rejected: Less powerful than TypeScript, inconsistent enforcement

**Impact**:
- Add `tsconfig.json` with strict mode enabled
- Use `.ts` file extensions for source files
- Type definitions for City, Clock, TimeState interfaces
- Vite handles TypeScript compilation transparently

---

###  2. UI Framework/Library Choice

**Question**: Which UI framework or library should we use - React, Vue, Svelte, or vanilla JavaScript?

**Decision**: **Vanilla JavaScript with minimal abstractions**

**Rationale**:
- **Constitution alignment**: Principle II explicitly states "Don't build a framework if a simple function will suffice"
- **Feature scope**: 3 component types (Clock, CitySelector, ClockGrid) - small enough for vanilla JS
- **Performance**: No framework overhead, direct DOM manipulation for 60fps animations
- **Bundle size**: Zero framework KB = faster page loads (aligns with <5 second load requirement)
- **No framework lock-in**: Easier to change or enhance later if truly needed
- **Learning**: Understanding vanilla JS patterns provides better foundation
- **YAGNI**: We don't have current evidence that we need framework features (routing, complex state, etc.)

**Implementation Approach**:
- Use Web Components (Custom Elements) for encapsulation if needed
- Simple event-driven architecture for clock synchronization
- Direct DOM manipulation with `document.createElement()` and event listeners
- CSS for styling, no CSS-in-JS complexity

**Alternatives Considered**:
- **React**: Most popular, great ecosystem, component model fits our needs
  - Rejected: 40KB+ gzipped runtime, JSX build step, overkill for 3 components
  - Violates Simplicity principle - adds unnecessary complexity
- **Vue**: Lighter than React, good DX, simpler API
  - Rejected: Still 30KB+ runtime, adds build/tooling complexity
  - YAGNI - we don't need reactivity system for simple clock updates
- **Svelte**: Compiles to vanilla JS, no runtime, very fast
  - Rejected: Adds custom syntax (.svelte files), build step complexity
  - Closer to vanilla but still unnecessary abstraction
- **Lit (Web Components library)**: Lightweight, standards-based
  - Considered acceptable fallback if vanilla becomes unwieldy
  - Defer decision until we see actual pain point

**Impact**:
- `src/components/` will contain plain `.js` files with DOM manipulation functions
- Simple module system (ES6 imports)
- Vite as bundler only (no framework-specific plugins needed)

---

### 3. Testing Framework Choice

**Question**: Which testing framework - Jest, Vitest, Playwright, or Cypress?

**Decision**: **Vitest for unit/integration + Playwright for acceptance tests**

**Rationale**:

**Vitest** (Jest-compatible, Vite-native):
- **Alignment**: Works natively with Vite (our chosen bundler), no config friction
- **Speed**: Faster than Jest (uses Vite's transform pipeline)
- **Compatibility**: Jest-compatible API, easy migration if needed later
- **Simplicity**: Single test runner for unit + integration tests
- **Modern**: Built for ES modules, no CommonJS complexity

**Playwright** (for acceptance/E2E tests):
- **Constitution requirement**: Acceptance tests must map to user stories (Principle I)
- **Browser coverage**: Tests in real browsers (Chrome, Firefox, Safari)
- **User perspective**: Tests actual user interactions (click, scroll, type)
- **Reliability**: Better than Selenium, handles timing issues well
- **Simplicity**: Single tool for cross-browser testing

**Testing Strategy**:
```
tests/
├── unit/           → Vitest (fast, isolated function tests)
├── integration/    → Vitest (component interaction tests with jsdom)
└── acceptance/     → Playwright (real browser, user story validation)
```

**Alternatives Considered**:
- **Jest**: Industry standard, huge ecosystem
  - Rejected: Slower than Vitest, config friction with Vite, not meaningfully better for our needs
- **Cypress**: Popular E2E tool, great DX
  - Rejected: Heavier than Playwright, Electron-based (not real browsers), overkill for simple acceptance tests
- **Testing Library**: Not a framework, but a testing utility
  - Accepted as complement: Can use `@testing-library/dom` with Vitest for component testing if helpful

**Impact**:
- `package.json` dependencies: `vitest`, `@playwright/test`
- Two test commands: `npm test` (Vitest) and `npm run test:e2e` (Playwright)
- Fast unit/integration tests, comprehensive acceptance coverage

---

## Technology Stack Summary

Based on research decisions above:

| Category | Choice | Justification |
|----------|--------|---------------|
| **Language** | TypeScript | Type safety, better tooling, self-documenting code |
| **UI** | Vanilla TypeScript | No framework needed, direct DOM control, fastest |
| **Bundler** | Vite | Modern, fast, native TypeScript support |
| **Testing** | Vitest + Playwright | Fast units with TS support, real browser acceptance tests |
| **Timezone** | `Intl.DateTimeFormat` | Built-in browser API, no library needed |
| **Storage** | localStorage | Built-in, simple, meets requirements |
| **Clock Rendering** | SVG | Scalable, performant, CSS-animatable |

**Constitution Compliance**:
- ✅ **Simplicity**: TypeScript with Vite is simple (native support), no framework, minimal dependencies
- ✅ **YAGNI**: Only chose what we need now, deferred abstractions, TypeScript provides real value
- ✅ **Test-First**: Selected tools support TDD workflow (Vitest has TypeScript support, Playwright user story validation)

**Next Steps**: Proceed to Phase 1 - Design (data-model.md, contracts, quickstart.md)

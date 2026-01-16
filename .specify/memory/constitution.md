<!--
Sync Impact Report:
Version Change: N/A → 1.0.0
Modified Principles: N/A (initial creation)
Added Sections:
  - Core Principles (3 principles: Test-First Development, Simplicity & YAGNI, Clear Documentation)
  - Development Workflow
  - Governance
Removed Sections: N/A
Templates Requiring Updates:
  ✅ .specify/templates/plan-template.md - Constitution Check section already references this file
  ✅ .specify/templates/spec-template.md - Already includes user scenarios and requirements sections aligned with principles
  ✅ .specify/templates/tasks-template.md - Already includes test-first workflow and user story organization
Follow-up TODOs: None - all placeholders filled
-->

# ClockProject Constitution

## Core Principles

### I. Test-First Development (NON-NEGOTIABLE)

Test-Driven Development (TDD) is mandatory for all feature work in ClockProject. The workflow is strictly enforced:

1. **Tests written first**: All acceptance tests and unit tests must be written before any implementation code
2. **User approval required**: Tests must be reviewed and approved by stakeholders before implementation begins
3. **Tests must fail**: Verify that tests fail initially (red state) before writing implementation
4. **Then implement**: Only after tests are failing should implementation code be written
5. **Red-Green-Refactor**: Follow the cycle strictly - failing tests → passing implementation → refactoring

**Rationale**: TDD ensures that requirements are clearly understood before coding begins, prevents scope creep, guarantees test coverage, and produces testable, modular designs. Making this non-negotiable establishes quality as a foundational value rather than an afterthought.

**Testing Requirements**:
- Unit tests for all business logic and core functions
- Integration tests for cross-component interactions
- Contract tests for all public APIs and interfaces
- Acceptance tests mapped to user stories

### II. Simplicity & YAGNI

"You Aren't Gonna Need It" (YAGNI) is a core design principle. Build only what is required now, not what might be needed in the future.

**Rules**:
- MUST NOT add features, abstractions, or infrastructure before they are needed
- MUST NOT build for hypothetical future requirements
- MUST justify any complexity that is added - simple solutions are preferred
- MUST NOT create premature abstractions - three instances of duplication before abstracting
- MUST NOT add configuration options or feature flags without concrete current use cases

**Rationale**: Over-engineering increases maintenance burden, slows development, and often results in unused code. Starting simple allows the design to emerge from actual needs rather than speculation. Code is easier to add than to remove.

**Examples**:
- Don't create a plugin system if you only have one implementation
- Don't add caching until performance problems are measured
- Don't build a framework if a simple function will suffice
- Don't create abstractions for one-time operations

### III. Clear Documentation

All features must have clear, user-facing documentation that enables users to understand and use the functionality without reading the code.

**Documentation Requirements**:
- **User scenarios**: Every feature must document the problems it solves with concrete examples
- **Acceptance criteria**: Clear, testable statements of what "done" means
- **API documentation**: All public interfaces must document parameters, return values, and error conditions
- **Quickstart guides**: Step-by-step instructions for common use cases
- **Examples**: Working code samples for typical usage patterns

**Rationale**: Documentation is a deliverable, not an afterthought. Writing documentation first (alongside tests) clarifies requirements and reveals ambiguities before implementation. Good documentation reduces support burden and enables others to use and maintain the code.

**Documentation is "done" when**:
- A new user can accomplish the primary task without asking questions
- All error messages are explained with remediation steps
- Edge cases and limitations are clearly stated

## Development Workflow

### Code Review Process

All code changes must go through peer review before merging:

1. **Pre-review checklist**:
   - All tests passing (including the new tests written first)
   - Documentation updated to reflect changes
   - Code follows project conventions
   - No unnecessary complexity added

2. **Review focus areas**:
   - Does the implementation match the approved tests?
   - Is the solution as simple as possible?
   - Is the documentation clear and complete?
   - Are there any violations of core principles?

3. **Approval requirements**:
   - At least one approving review from a team member
   - All automated checks passing
   - All review comments addressed or explicitly deferred with justification

### Complexity Justification

Any violation of the Simplicity & YAGNI principle must be explicitly justified:

- **What** complexity is being added (e.g., new abstraction layer, caching system, configuration option)
- **Why** it is needed right now (specific problem being solved)
- **What** simpler alternatives were considered and why they were rejected

This justification must be documented in the implementation plan and reviewed before implementation.

## Governance

### Constitutional Authority

This constitution supersedes all other development practices, guidelines, and conventions. When conflicts arise, the constitution takes precedence.

### Amendment Process

Amendments to this constitution require:

1. **Proposal**: Written proposal explaining the change, rationale, and impact
2. **Review period**: Minimum 48 hours for team review and feedback
3. **Approval**: Consensus from the core team
4. **Migration plan**: If the amendment changes existing practices, a plan for updating existing code and documentation
5. **Version bump**: Semantic versioning applied according to the change type (see Versioning below)

### Compliance Verification

All pull requests and code reviews must verify compliance with this constitution:

- Tests written before implementation (Principle I)
- No unnecessary complexity or premature features (Principle II)
- Documentation complete and clear (Principle III)
- Code review process followed
- Any complexity justified

### Versioning

This constitution follows semantic versioning (MAJOR.MINOR.PATCH):

- **MAJOR**: Backward incompatible changes - removal or redefinition of core principles, changes that invalidate existing practices
- **MINOR**: Backward compatible additions - new principles added, materially expanded guidance, new sections
- **PATCH**: Clarifications, wording improvements, typo fixes, non-semantic refinements

### Runtime Development Guidance

For detailed runtime instructions on using the Speckit workflow system and executing commands, refer to the command files in `.claude/commands/speckit.*.md`. These command files contain agent-specific execution instructions and must remain consistent with the principles defined in this constitution.

**Version**: 1.0.0 | **Ratified**: 2026-01-15 | **Last Amended**: 2026-01-15

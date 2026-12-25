---
trigger: manual
description: 'Audit duplicate UI components and hardcoded styles, then safely refactor them into reusable global components or design system tokens.'
---

# Audit & Refactor Duplicate Components into Global / Design System

## Objective

Scan the target directory or entire frontend codebase to identify duplicated UI patterns, ad-hoc styling, and hardcoded values—then safely consolidate them into the project's global components and design system tokens **without breaking existing business logic or API contracts**.

## Strict Stop-and-Wait Workflow

Execute this task strictly in phases. **Stop and wait for my approval after Phase 1** before modifying any file.

### Phase 1: Audit & Diagnosis (Read-Only)

Do NOT edit any code in this phase. Inspect the codebase and report:

1. **Design System Status:**
   - Check if semantic design tokens (colors, spacing, typography, border radius, shadows) and base UI primitives already exist.
   - Flag hardcoded hex colors, arbitrary pixel values, or inconsistent utility classes across components.
2. **Duplicate Component Candidates (appeared in 2+ places):**
   - Identify repeated UI patterns (e.g., form fields, selects, modals, confirm dialogs, data tables, status badges, pagination, filter popovers, empty states, action toolbars).
   - List each candidate with: **file paths where it appears**, **similarity level**, and **domain differences** that need to be parameterized via props/slots/events.
3. **Existing Global Components Check:**
   - Check if an equivalent component already exists in the shared/global folder that simply isn't being reused.
4. **Proposed Refactor Plan:**
   - Present a prioritized table (High Impact / Medium / Low) showing the proposed global component name, location, props/events interface, and files to update.

> **Stop here and wait for confirmation** before executing Phase 2.

### Phase 2: Design System & Global Component Creation

- **If no design system exists yet:** Create minimal semantic tokens (colors, typography, spacing, radius, shadows) in the global stylesheet/theme config first.
- Build or update each approved global component inside the shared/global components folder (e.g., `src/components/ui/` or the repository's existing shared path).
- **Keep global components strictly domain-agnostic:**
  - Pass labels, options, values, loading states, and behaviors via props, events (`emit`), or slots.
  - Zero API calls, store mutations, or hardcoded business text inside global components.
  - Use clean, typed interfaces (e.g., TypeScript props/emits) and follow existing naming conventions.
- Support flexible formatting where needed (e.g., keep numeric/currency inputs configurable so display formatting does not pollute raw emitted values).

### Phase 3: Incremental Migration

- Replace duplicated local code **one component category at a time** (do not rewrite unrelated files in the same pass).
- Preserve all existing `v-model` bindings, validation rules, error messages, keyboard behavior, accessibility attributes, and API payload shapes.
- Remove unused local CSS/SCSS, dead helper functions, or orphaned local components left behind after migration.

### Phase 4: Verification

- Run the project's type-check, linter, and build commands (or summarize what could not be run).
- Provide a concise summary listing:
  - New/updated design tokens
  - New/updated global components and their props/events
  - Migrated files
  - Any edge cases intentionally skipped (with reason)

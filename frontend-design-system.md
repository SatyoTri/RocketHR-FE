---
trigger: glob
globs: '**/*.vue, **/*.tsx, **/*.jsx, **/*.css, **/*.scss'
description: 'Enforce design system consistency and reusable global components for frontend code.'
---

# Frontend Design System & Component Rules

## 1. Design System First

- Always inspect existing design tokens, variables, theme configs, and shared UI primitives before writing any UI code.
- Reuse existing colors, spacing, typography, border radius, and shadow tokens. Never hardcode random hex colors or arbitrary pixel values when a token exists.
- **If no design system exists yet:** Before building complex pages, establish a minimal design system first (semantic color tokens, typography scale, spacing scale, and base form/button/surface primitives) in the project's global style/theme directory, then build the feature on top of it.

## 2. Reusable & Global Components

- Before creating a new UI component, check the shared/global components folder to avoid duplication.
- If a component being created is likely to be reused across 2+ pages or features (e.g., modals, form fields, selects, data tables, status badges, pagination, filter popovers, confirm dialogs), build it as a **global/shared component** rather than nesting it inside a single page.
- Keep global components domain-agnostic: pass data and behavior via props/events/slots, with zero hardcoded business text or API calls inside them.

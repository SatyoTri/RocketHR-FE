# Project Engineering Rules

## Clean Code Standards

- Write small, cohesive, single-responsibility functions/methods with descriptive names.
- Avoid magic numbers and hardcoded strings; extract them into constants or enums.
- Use early returns to avoid deep nesting.
- Handle errors explicitly with meaningful messages; never swallow exceptions silently.
- Do not duplicate logic (DRY): if the same logic appears 2+ times, extract a shared helper/utility.
- Preserve existing conventions, naming patterns, and formatting in the repository.

## Workflow Before Editing

- Inspect the existing folder structure and nearby files before creating new files.
- Never invent new libraries or patterns if the project already has an equivalent solution.

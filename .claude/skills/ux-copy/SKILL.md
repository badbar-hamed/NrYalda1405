---
name: ux-copy
description: Write or review concise Persian and English interface copy while preserving documented product behavior, localization, and accessibility.
---

# UX copy

## Before writing
Establish the screen or flow, user's current state, intended action, actual product behavior, glossary, and visible character/layout constraints. Never invent promises, policies, prices, statuses, or outcomes.

## Writing rules
- Use approved product terminology consistently. If a domain term is missing or ambiguous, flag it rather than silently standardizing it.
- Keep copy natural, respectful, specific, and concise.
- Write labels from the user's perspective, not the system's internal model.
- CTA text should name the action and, where useful, its outcome.
- Keep visible labels, accessible names, validation, and confirmation copy consistent.
- In mixed Persian/Latin text, isolate directional fragments rather than inserting manual spaces.
- Follow the project's numeral and localization conventions.

## Common patterns
- Errors: what happened, reason if known, then useful recovery action. Never expose stack traces or internal API details.
- Empty states: explain what belongs here, why it may be empty when known, and the next useful action.
- Loading: communicate progress without inventing time estimates.
- Destructive actions: state the exact action and consequence; use specific action labels.
- Success: say only what has actually happened.

## Output
Provide recommended copy by UI element, alternatives where useful, rationale, layout/localization notes, and unresolved terminology or behavior questions.

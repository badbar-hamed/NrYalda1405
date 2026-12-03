---
name: design-system
description: Audit, document, and propose extensions to frontend design tokens, components, variants, and interaction patterns.
---

# Design system

Inspect the project's actual token definitions, component library, styles, and design references before making recommendations. Do not assume token names or invent values.

## Audit
- Token usage: colors, typography, spacing, radii, shadows, breakpoints, and motion.
- Component reuse: use existing components and variants instead of duplicating patterns.
- Variants and states: default, hover, focus-visible, active, disabled, loading, error, and responsive states as applicable.
- Accessibility: semantic roles, keyboard behavior, contrast, labels, and touch targets.
- RTL: logical properties, mixed-direction isolation, and directional icon behavior.
- Consistency: component naming, APIs, composition, and visual behavior.

## Document
Capture each component's purpose, API/props, variants and states, responsive and RTL behavior, tokens, accessibility requirements, content edge cases, and limitations.

## Propose an extension
1. State the user problem and why current components are insufficient.
2. Find the closest existing component or composition.
3. Propose a focused API, variants, states, tokens, responsive behavior, and accessibility requirements.
4. Identify migration and compatibility impact.
5. Ask for approval before adding global tokens, dependencies, or changing shared foundations.

Do not create a parallel token system or introduce arbitrary hardcoded design values. Keep changes scoped to the task.

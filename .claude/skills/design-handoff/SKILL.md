---
name: design-handoff
description: Turn an approved frontend design into an implementation-ready specification with responsive rules, component states, assets, and interaction behavior.
---

# Design handoff

Create a handoff only from an approved design or clearly identified reference. Do not invent behavior or silently resolve product decisions.

## Capture
- Screens, frames, viewport sizes, and intended responsive transitions.
- User task, information hierarchy, and primary/secondary actions.
- Component inventory and existing component reuse.
- Exact content, labels, validation copy, and localization requirements.
- States: default, hover, focus, active, disabled, loading, empty, error, and success as applicable.
- Interaction details: trigger, result, navigation, dismissal, keyboard behavior, and persistence when specified.
- Design tokens and asset references; identify missing or ambiguous values.
- RTL behavior, mixed-direction text, safe-area handling, and responsive edge cases.

## Implementation notes
- Map design elements to existing repository components and patterns.
- Specify behavior and acceptance criteria, not implementation details unsupported by the codebase.
- Identify accessibility requirements and test scenarios.
- Flag unresolved decisions and missing assets rather than guessing.

## Deliverable
Produce a concise specification containing scope, screen inventory, component mapping, responsive behavior, interaction/state matrix, assets/tokens, accessibility notes, acceptance criteria, and open questions.

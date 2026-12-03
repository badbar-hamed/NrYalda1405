---
name: ui-code-review
description: Review frontend changes for UI quality, accessibility, responsive behavior, RTL correctness, forms, states, performance, and maintainability.
---

# UI code review

Review only the changed scope and relevant surrounding code. Distinguish correctness/accessibility defects from advisory improvements.

## Semantics and accessibility
- Use buttons for actions and anchors for navigation; avoid clickable generic elements.
- Give icon-only controls accessible names.
- Maintain a logical heading hierarchy and associate every form field with a label.
- Provide visible focus styles; never remove outlines without a replacement.
- Associate field errors with inputs and communicate status without relying on color alone.

## RTL and responsive layout
- Prefer CSS logical properties and consistent DOM/visual order.
- Isolate mixed Persian/Latin text.
- Check narrow viewports, long content, truncation, and flex/grid overflow.
- Fixed bars must include safe-area padding and leave room in page content.

## Forms and states
- Use appropriate input types, autocomplete, and input modes.
- Do not block paste or keyboard navigation.
- Prevent duplicate submission only while a request is in progress.
- Loading placeholders should reserve final dimensions.
- Provide empty and error states for data-driven content.

## Motion and performance
- Respect prefers-reduced-motion.
- Prefer transform/opacity for animation; avoid broad transition: all.
- Avoid unnecessary rerenders, layout shifts, oversized assets, and avoidable dependencies.

## Maintainability
Follow established architecture, component patterns, naming, formatting, and token usage. Do not introduce unrelated refactors or dependencies.

## Review output
Report findings with file/line, evidence, impact, severity, and suggested fix. Include positive observations and unverified runtime checks. Do not modify code during a review unless explicitly asked.

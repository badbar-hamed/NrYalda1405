---
name: accessibility-review
description: Audit frontend designs and implementations for accessibility, keyboard operation, semantic markup, forms, focus, and RTL issues.
---

# Accessibility review

Audit the supplied design, page, or component. Separate verified defects from recommendations and unverified runtime behavior.

## Perceivable
- Aim for WCAG contrast ratios: 4.5:1 for normal text and 3:1 for large text and meaningful UI graphics.
- Do not use color as the only status or meaning cue.
- Check text size, line height, zoom/reflow, truncation, and readable hierarchy.
- Provide meaningful alternative text for informative images; use empty alt text for decorative images.
- Ensure content remains understandable if images or icons fail to load.

## Operable
- All functionality must be keyboard accessible with logical focus order and visible focus indicators.
- Dialogs and sheets should manage focus, close appropriately with Escape, and restore focus to the trigger.
- No keyboard traps; no essential action should depend on hover.
- Use sufficiently large and well-spaced touch targets, following project tokens or platform guidance.
- Fixed elements must not obscure content and must respect safe areas.

## Understandable and robust
- Associate visible labels with inputs.
- Explain validation errors and how to recover; associate field errors programmatically.
- Provide useful loading, empty, error, disabled, and success states.
- Prefer semantic HTML and native controls. Use buttons for actions and links for navigation.
- Expose accessible names, roles, and states for custom controls.
- Announce important asynchronous updates with restrained live-region usage.

## RTL and localization
Use logical CSS properties, isolate mixed-direction text, and check Persian typography, numerals, long labels, and screen-reader pronunciation where possible.

## Testing discipline
Inspect source and rendered behavior separately. Do not claim keyboard, screen-reader, zoom, automated scan, or browser tests unless they were actually run. Record unavailable checks as unverified.

## Output
Provide a summary, findings (evidence, severity, impact, fix), checks performed, and unverified items. A blocker must prevent an essential task or violate an explicit project requirement.

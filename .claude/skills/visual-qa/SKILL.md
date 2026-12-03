---
name: visual-qa
description: Perform visual QA across responsive layouts, RTL, component alignment, content states, and accessibility details.
---

# Visual QA

Review every relevant screen at representative viewport sizes. Use actual rendered output when available; source inspection alone does not prove visual behavior.

## Checklist
- Alignment: headings, text, controls, and sections follow the intended reading direction.
- Spacing: related elements are grouped consistently; unrelated sections are clearly separated.
- Sizing: sibling controls and cards align; icons are centered within their hit areas.
- Hierarchy: primary information and actions are prominent without competing accents.
- Typography: check realistic, long, multiline Persian and Latin content.
- Contrast: text and controls remain legible on all backgrounds and images.
- Icons: correct direction, consistent style, crisp assets, and accessible names for icon-only controls.
- Responsive: no clipping, horizontal overflow, broken grids, or lost content between breakpoints.
- States: loading, empty, error, disabled, success, and validation states are visually complete.
- Fixed UI: sticky headers/footers do not obscure content and respect safe-area insets.
- Focus: keyboard focus is visible and not clipped.
- Motion: transitions are purposeful and respect reduced-motion preferences.

## Report
List each finding with screen/viewport, evidence, severity, and concrete fix. Include what was checked, what could not be checked, and assumptions. Do not claim a visual or accessibility test was performed without inspecting the relevant output.

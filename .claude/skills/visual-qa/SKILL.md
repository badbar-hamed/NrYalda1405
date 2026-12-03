---
name: visual-qa
description: Perform visual QA against a supplied screenshot or design reference, including responsive layouts, RTL, component alignment, content fidelity, and accessibility details.
---

# Visual QA

Review rendered output against the supplied reference whenever one exists. Use actual rendered output when available; source inspection alone does not prove visual behavior.

## Reference comparison
- Render at the reference image's intrinsic dimensions or closest practical viewport first.
- Compare section order, content density, overall silhouette, container widths, alignment, proportions, whitespace, typography, colors, borders, radii, shadows, illustrations, image crops, and CTA placement.
- Check both the first viewport and the complete page; do not let an accurate hero conceal missing or inaccurate lower sections.
- Compare the reference and output side by side or with an overlay/diff when tooling permits. Fix the largest visible mismatches first, then refine smaller details.
- Preserve the reference's actual content and details. Do not substitute generic cards, stock imagery, gradients, or placeholder copy when the reference provides specific visual material.
- For a standalone HTML deliverable, verify it opens directly from disk and does not depend on a server, CDN, remote font, or network resource.

## Responsive and RTL checklist
- Check alignment and reading order for RTL content; ensure DOM order and keyboard order remain logical.
- Use CSS logical properties and isolate mixed-direction Persian/Latin fragments.
- Check narrow, reference-width, and wide viewports for clipping, horizontal overflow, broken grids, and lost content.
- Check realistic, long, multiline Persian and Latin content.
- Ensure fixed UI does not obscure content and respects safe-area insets.
- Check keyboard focus, contrast, touch areas, and reduced-motion behavior where applicable.

## General visual checklist
- Spacing and grouping should communicate relationships consistently.
- Typography should preserve hierarchy and remain legible on every background.
- Icons and illustrations should have correct direction, coherent style, and suitable accessible treatment.
- Check loading, empty, error, disabled, success, and validation states only where the implemented page actually needs them.
- Motion should be purposeful and respect reduced-motion preferences.

## Report
List each finding with screen/viewport, evidence, severity, and concrete fix. Include what was checked, what could not be checked, and assumptions. Do not claim a visual or accessibility test was performed without inspecting the relevant rendered output.

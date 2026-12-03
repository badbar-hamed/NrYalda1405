# Agent Instructions

## Project context
- This repository is the source of truth for the Yalda 1405 campaign page.
- The current design reference is `1170x585 copy.png`: a tall, Persian, right-to-left Yalda promotional landing page.
- At the time these instructions were written, the repository contains the reference image and agent guidance, but no frontend application scaffold. Do not initialize a framework or add a build system for this task.
- Inspect the repository before deciding on a framework, package manager, routing model, or component library. Preserve established conventions if an application scaffold is added later.

## Primary workflow: reference image to standalone HTML
- When the user asks to build from a supplied screenshot/mockup, use `.claude/skills/reference-image-to-standalone-html/SKILL.md`.
- Treat the supplied image as the visual source of truth, not merely as inspiration. Reconstruct its layout, hierarchy, colors, typography, spacing, content, imagery, and decorative details as closely as practical.
- Unless the user specifies another path, deliver a single, self-contained `index.html` at the repository root.
- A standalone deliverable must work when opened directly from disk and must not require a build step, package installation, server, CDN, remote font, or network request. Inline CSS and any necessary JavaScript; embed required assets as data URIs or inline SVG.
- Do not use the complete reference screenshot as the page background or as one full-page image. Build the page with semantic HTML and CSS; reuse or derive individual visual assets only when appropriate.
- Do not invent product behavior, destinations, claims, figures, or copy that cannot be read from the reference or supplied by the user. Preserve visible Persian copy faithfully; flag genuinely unreadable text instead of guessing.
- Keep the original reference image unchanged.

## Frontend design workflow
1. Understand the user's task, the source image, the page purpose, content, and primary action.
2. Inspect available assets and the existing repository before choosing implementation details.
3. Map the reference into sections, hierarchy, key dimensions, colors, typography, imagery, and spacing before coding.
4. Implement mobile-first while matching the reference's natural dimensions and proportions as the primary fidelity target.
5. For Persian interfaces, use `lang="fa"`, `dir="rtl"`, suitable Persian typography, natural copy, and correct bidirectional handling for mixed Persian/Latin content.
6. Cover relevant visual states without inventing interactions that the reference does not specify.
7. Verify the page at the reference viewport and narrower/wider widths. Compare rendered output against the image and iterate on visible differences.
8. Run available checks and report anything not verified.

## Design principles
- Prioritize fidelity to the supplied reference, task clarity, information hierarchy, legibility, and responsive behavior.
- Use semantic HTML and native controls where possible. Interactive elements must be keyboard-accessible, have accessible names, and show visible focus.
- Aim for WCAG contrast: 4.5:1 for normal text and 3:1 for large text and meaningful UI graphics. Never communicate meaning through color alone.
- Respect reduced-motion preferences and avoid unnecessary animation or layout shifts.
- Prefer CSS logical properties (inline/block) so RTL and LTR layouts remain robust.
- Avoid unnecessary dependencies, abstractions, and decorative additions that are not supported by the reference.

## Working rules
- Read relevant source files and nearby patterns before editing.
- Do not overwrite user changes or unrelated files.
- Do not add dependencies without a clear need.
- Keep content, styling, and behavior aligned with existing conventions and the supplied reference.
- Run relevant lint, type-check, tests, and build commands when available. For standalone HTML, also verify that it opens without a server and has no required external network resources.
- In the final summary, list changed files, checks run, visual comparison performed, and remaining caveats.

# Agent Instructions

## Project context
- This repository is the source of truth for the Yalda 1405 project.
- Inspect the repository before deciding on a framework, package manager, routing model, or component library. Do not assume a stack until verified from files.
- Preserve established architecture, dependencies, naming, and conventions. Prefer the smallest coherent change.

## Frontend design workflow
1. Understand the user, page purpose, primary task, content, and required states.
2. Inspect existing screens, assets, tokens, components, and responsive behavior. Reuse them where appropriate.
3. Establish a clear, feature-specific visual direction; avoid generic templates and purposeless decoration.
4. Design mobile-first, then verify tablet and desktop behavior according to actual product requirements.
5. For Persian interfaces, treat RTL as a first-class requirement, handle mixed Persian/Latin text correctly, and use readable Persian typography and natural copy.
6. Cover loading, empty, error, disabled, success, and long-content states where relevant.
7. Implement semantic, accessible, responsive UI using existing design tokens.
8. Run available checks and visually review representative viewport sizes. Report anything not verified.

## Design principles
- Prioritize task clarity, information hierarchy, legibility, consistency, and useful feedback.
- Use real project content and assets; do not invent product claims, user data, or behavior.
- Use semantic HTML and native controls where possible. Interactive elements must be keyboard-accessible, named accessibly, and show visible focus.
- Aim for WCAG contrast: 4.5:1 for normal text and 3:1 for large text and meaningful UI graphics. Never communicate meaning through color alone.
- Respect reduced-motion preferences and avoid unnecessary animation or layout shifts.
- Prefer CSS logical properties (inline/block) so RTL and LTR layouts remain robust.
- Keep components focused and reusable; avoid premature abstractions and unnecessary dependencies.

## Working rules
- Read relevant source files and nearby patterns before editing.
- Do not overwrite user changes or unrelated files.
- Do not add dependencies without a clear need.
- Keep content, styling, and behavior aligned with existing conventions.
- Run relevant lint, type-check, tests, and build commands when available.
- In the final summary, list changed files, checks run, and remaining caveats.

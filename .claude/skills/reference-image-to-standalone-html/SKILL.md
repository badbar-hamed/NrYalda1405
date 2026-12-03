---
name: reference-image-to-standalone-html
description: Recreate a supplied webpage screenshot or visual mockup as a faithful, responsive, self-contained single HTML file without a framework or build step.
---

# Reference image to standalone HTML

Use this skill when the user supplies a screenshot/mockup and asks for a webpage, landing page, or HTML recreation—especially when they explicitly request a standalone HTML file.

## Goal and deliverable
- The screenshot is the primary visual specification. The goal is faithful reconstruction, not a redesign inspired by it.
- Unless the user names another location, create `index.html` in the repository root.
- Deliver exactly one self-contained HTML file unless the user explicitly asks for separate assets or files.
- The result must open with a normal browser by double-clicking the file or using a `file://` URL. No framework, package installation, build step, development server, CDN, remote script, external stylesheet, remote font, or network access may be required.
- Put CSS in a `<style>` block and any necessary JavaScript in an inline `<script>`. Embed required raster assets as data URIs and vector artwork as inline SVG. Prefer no JavaScript when the page is static.
- Do not turn the full screenshot into a background image, a single `<img>`, or an iframe. Rebuild the page as real HTML elements and CSS. Do not hide a screenshot inside a canvas to imitate implementation.

## 1. Inspect and map the reference
Before writing code:
1. Open the supplied image itself and inspect it at full resolution. Record its intrinsic dimensions and aspect ratio.
2. Identify the page type, target audience, primary message, visible actions, language, and reading direction.
3. Divide the page into its actual sections from top to bottom. Record each section's approximate height, width, background, content alignment, spacing, and relationship to adjacent sections.
4. Note the visual system: dominant/accent/background colors, typography families and weights, font sizes, line heights, border treatments, radii, shadows, icon style, image crops, and decorative motifs.
5. Transcribe visible copy exactly, including Persian punctuation, digits, prices, dates, and labels. Do not paraphrase promotional copy. Mark only genuinely unreadable text as uncertain.
6. Inventory repository assets. Reuse real logos, illustrations, and images where available. Do not replace a distinctive supplied illustration with emoji or generic stock imagery.

Create a brief internal visual map before implementation: section sequence, content per section, major measurements, palette, typography, and asset needs.

## 2. Build the page
- Use semantic HTML landmarks and elements: `header`, `main`, section headings, lists/cards where appropriate, and `footer` when present.
- For Persian pages, set `<html lang="fa" dir="rtl">`. Keep text flow, alignment, and visual grouping consistent with the reference.
- Use CSS logical properties (for example `margin-inline`, `padding-inline`, `inset-inline`) instead of assuming left-to-right layout.
- Keep the main content width and section proportions faithful to the source at its intrinsic viewport. Then make the layout fluid for narrower and wider screens without changing its visual character.
- Match the original hierarchy and page rhythm: prominent hero, heading scale, paragraph measure, whitespace, section transitions, card arrangement, decorative placement, and final CTA.
- Use CSS variables for a small, coherent palette and spacing/type scales when they help consistency. Do not invent a large design system for a one-page recreation.
- Choose locally available Persian-capable fonts or sensible system fallbacks. Do not fetch web fonts.
- Use real content. Preserve every visible section; do not omit lower-page content just because it falls below the initial viewport.
- Only implement interactions that are explicit in the reference or supplied requirements. Do not invent CTA destinations, forms, navigation, pricing logic, or dynamic behavior. Where a destination or behavior is unknown, preserve the visual affordance without pretending an action works.
- Use responsive adaptations intentionally: retain the source composition at the reference width, then stack/reflow content on narrow screens while preserving order and hierarchy. Avoid horizontal scrolling.

## 3. Quality and accessibility
- Maintain readable contrast, scalable text, semantic headings, useful alt text, keyboard access, and visible focus for any actual interactive element.
- Decorative images should not create redundant screen-reader announcements.
- Respect `prefers-reduced-motion`; avoid animation unless it is part of the reference and adds meaning.
- Ensure text remains selectable and search-friendly; do not rasterize all text into images.
- Ensure the page remains understandable if an optional decorative asset fails to render.

## 4. Verify and iterate
1. Open the resulting HTML in a real browser when tooling permits. Source inspection alone is not visual verification.
2. Capture a full-page screenshot at the reference image's intrinsic viewport and compare it directly with the supplied image.
3. Fix large differences first: missing/extra sections, overall dimensions, section heights, content width, layout, dominant colors, and image placement.
4. Refine smaller differences next: font weight/size, line height, gaps, borders, corner radii, shadows, icon alignment, and decorative details.
5. Check at least one narrow mobile viewport and one wider viewport. Keep the reference-width result as the main fidelity target.
6. Test opening the file directly from disk and confirm no remote resources or build tools are required.

Do not claim pixel-perfect fidelity, browser testing, or offline operation unless those checks were actually performed.

## Final response
Report:
- The path to the standalone HTML file.
- Whether it opens directly from disk without network access.
- The viewports used for visual comparison.
- Important approximations, unreadable content, or unavailable assets.

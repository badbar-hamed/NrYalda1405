---
name: rtl-mobile-design
description: Design and implement Persian RTL interfaces with mobile-first responsive layouts, correct bidirectional text, typography, and interaction patterns.
---

# RTL mobile design

Apply these checks whenever creating or changing a Persian or RTL screen.

## Direction and layout
- Set document and relevant component direction explicitly (dir="rtl" where appropriate).
- Use CSS logical properties such as margin-inline, padding-inline, inset-inline, border-inline, and text-align: start; avoid hard-coded left/right layout rules.
- Keep reading order, DOM order, keyboard order, and visual order consistent.
- Mirror directional icons (back/forward/chevrons) when meaning depends on direction; do not mirror universal icons unnecessarily.
- Use bdi or unicode-bidi: isolate for Latin names, URLs, handles, codes, and other mixed-direction fragments.

## Persian content and typography
- Choose a Persian-capable font already present in the project; do not add a font dependency without need.
- Use natural, concise Persian. Keep punctuation and numerals consistent with product localization rules.
- Do not apply letter spacing to Persian text.
- Test long Persian words, names, multiline labels, dates, phone numbers, and mixed Persian/Latin content.
- Inputs for phone numbers, codes, and technical identifiers should follow the product's expected digit format.

## Mobile-first behavior
- Design the narrow viewport first, then expand to tablet and desktop.
- Ensure controls have comfortable touch areas and adequate spacing.
- Bottom-fixed actions must respect safe-area insets and must not cover scrollable content.
- Avoid horizontal overflow; test long labels, tables, dialogs, and navigation.
- Do not hide important content at larger breakpoints unless requirements call for it.

## Verification
Check alignment, icon direction, focus states, validation, empty/loading/error states, and long-content behavior at representative viewport sizes. Follow project tokens and existing component conventions; never guess token names or values.

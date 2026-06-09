---
name: sr-only anchor navigation conflict
description: Using sr-only (position:absolute 1px×1px) instead of hidden on the GEO static-content block breaks scrollToSection — children still have non-null offsetParent.
---

## Rule

When `#static-content` uses sr-only CSS (`position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0,0,0,0)`), its child section IDs have `offsetParent !== null` — the old check was not sufficient.

Use `getBoundingClientRect().width > 50` to distinguish real React sections (full viewport width) from sr-only clones (0px bounding rect due to overflow:hidden clipping on the parent).

**Why:** The GEO optimization removed `hidden` attribute from `#static-content` and replaced it with sr-only CSS injected by an inline script. This keeps content readable for LLM scrapers while hiding it visually. But sr-only elements are `position:absolute` — children inherit positioned context and have non-null `offsetParent`. `scrollToSection` was scrolling to the invisible 1px clone instead of the real React section.

**How to apply:** Any utility or component that needs to find a visible section by ID must use the `getBoundingClientRect().width > 50` check (already implemented in `src/lib/utils.ts`). Never use `offsetParent !== null` alone when a sr-only static block shares IDs with React sections.

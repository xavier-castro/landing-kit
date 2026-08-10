# 004 — Global prefers-reduced-motion for UI motion

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file (`globals.css`), ~25 lines
- **Depends on**: ideally after `002` and before/with overlay work; can land anytime after `003`

## Problem

Almost no reduced-motion handling exists for production UI.

```tsx
/* Only hit today — and Liquid is unused on the home page */
/* src/components/canvasui/Liquid.tsx:961 */
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
```

Meanwhile Sheet, Dialog, AlertDialog, Popover, Dropdown, Tooltip, Select use `animate-in` / `zoom-in-95` / translate enter-exits with no media query. Reduced motion must mean **gentler**, not zero: keep opacity/color feedback, drop large movement.

## Target

Add to `src/styles/globals.css` after the existing `@layer base` (or inside a new `@layer base` block):

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  /*
   * Keep opacity/color comprehension; strip movement from UI chrome.
   * tw-animate-css utilities + Base UI data-*-style transforms.
   */
  .animate-in,
  .animate-out,
  .fade-in-0,
  .fade-out-0,
  .zoom-in-95,
  .zoom-out-95,
  .slide-in-from-top-2,
  .slide-in-from-bottom-2,
  .slide-in-from-left-2,
  .slide-in-from-right-2,
  .slide-in-from-top,
  .slide-in-from-bottom,
  .slide-in-from-left,
  .slide-in-from-right,
  [class*="slide-in-from-"],
  [class*="slide-out-to-"],
  [class*="zoom-in-"],
  [class*="zoom-out-"] {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  /* Base UI sheet/dialog starting & ending transforms → opacity-only feel */
  [data-slot="sheet-content"],
  [data-slot="dialog-content"],
  [data-slot="alert-dialog-content"],
  [data-slot="popover-content"],
  [data-slot="dropdown-menu-content"],
  [data-slot="tooltip-content"],
  [data-slot="select-content"],
  [data-slot="hover-card-content"] {
    transition-property: opacity !important;
    transition-duration: 150ms !important;
    transition-timing-function: ease !important;
  }

  [data-slot="sheet-content"][data-starting-style],
  [data-slot="sheet-content"][data-ending-style],
  [data-slot="dialog-content"].data-starting-style,
  [data-slot="dialog-content"].data-ending-style {
    transform: none !important;
  }

  /* Prefer attribute selectors Base UI actually sets — verify in DOM.
     Base UI uses data-starting-style / data-ending-style as attributes: */
  [data-slot="sheet-content"][data-starting-style],
  [data-slot="sheet-content"][data-ending-style] {
    transform: none !important;
  }

  /* Accordion: allow height collapse without long motion */
  [data-slot="accordion-content"] {
    animation: none !important;
    transition-duration: 150ms !important;
  }

  /* Assistant panel (plan 005) — class hook */
  .motion-panel {
    transition-property: opacity !important;
    transition-duration: 150ms !important;
    transform: none !important;
  }
}
```

Also ensure `html { scroll-behavior: smooth; }` (already in globals) is overridden to `auto` under the query (included above).

**Important implementation note for executor:** Base UI may set `data-starting-style=""` empty attributes. Use attribute presence selectors `[data-starting-style]` not class dots. After implementing, open the sheet with reduced-motion emulated and confirm `transform` is none while opacity still fades ~150ms.

If `!important` wars with Tailwind, scope more narrowly rather than deleting motion entirely site-wide (do not zero `transition` on `button` colors).

Do **not** disable `animate-spin` on spinners under reduced motion beyond the browser default — optional soften:

```css
@media (prefers-reduced-motion: reduce) {
  .animate-spin {
    animation-duration: 1.5s !important; /* slower, still indicates progress */
  }
}
```

## Repo conventions to follow

- Global a11y CSS belongs in `src/styles/globals.css`, not per-component copies.
- `data-slot="…"` attributes are already on shadcn primitives — prefer those hooks.
- Liquid already has JS reduced-motion — leave it alone.

## Steps

1. Open `src/styles/globals.css`.
2. Confirm `html { scroll-behavior: smooth; }` exists in `@layer base`.
3. Append the `@media (prefers-reduced-motion: reduce)` block from Target (clean up any duplicate selectors while writing — one coherent block).
4. Verify attribute selectors against a live Sheet open in DevTools (Elements panel: look for `data-starting-style` on the popup).
5. Adjust selectors if slot names differ (`data-slot` values are defined in each ui/*.tsx file — grep `data-slot=` if needed).

## Boundaries

- Do NOT remove all transitions globally (`* { transition: none }` is forbidden).
- Do NOT edit Liquid.tsx.
- Do NOT add a React `useReducedMotion` hook in this plan (CSS-first is enough for current stack).
- Do NOT change toast library internals.

## Verification

- **Mechanical**: build + tsc pass.
- **Feel check**:
  - Chrome DevTools → Rendering → **Emulate CSS media feature prefers-reduced-motion: reduce**.
  - Open mobile sheet: no large slide; brief opacity change OK.
  - Open any Dialog if available: no zoom fly-in.
  - Buttons still change color on hover; press scale may be neutralized by transition-property rules — acceptable.
  - Spinner still communicates loading (spin slower or still present).
  - Turn emulation off: sheet full-edge slide from plan 002 returns.
- **Done when**: with reduced-motion on, no multi-hundred-ms translate/zoom on sheet/dialog; opacity feedback remains; scroll-behavior is auto.

# 008 — Navigation menu under 300ms with token easings

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: LOW
- **Category**: Easing & duration + Performance
- **Estimated scope**: 1 file (`navigation-menu.tsx`)
- **Depends on**: `003-motion-tokens`
- **Priority note**: Component is **not mounted** in current chrome (`site-nav` uses plain links + Sheet). Fix for kit completeness / future use. Skip in a tight ship if needed — do 001–006 first.

## Problem

```tsx
/* src/components/ui/navigation-menu.tsx — current hotspots */

/* ~line 74 chevron */
"… transition duration-300 … rotate-180 …"

/* ~line 87 content */
"… transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] … group-data-[viewport=false]/navigation-menu:duration-300 …"

/* ~line 111 positioner */
"… transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] …"

/* ~line 116 popup */
"… transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] …
 data-ending-style:scale-90 … data-starting-style:scale-90 …"
```

Issues:

1. **350ms** exceeds the 300ms UI budget for non-marketing chrome.
2. One-off cubic-bezier duplicates token work.
3. Positioner animates `top/left/right/bottom` (layout). Popup animates `width/height` (layout).
4. `scale-90` on start is OK (not scale 0); keep ≥0.9.
5. `transition-all` on trigger/link (lines 59, 132) — fold into plan 007 allowlists.

## Target

| Spot | Target |
| --- | --- |
| Chevron | `transition-transform duration-200 ease-[var(--ease-out)]` (rotate only) |
| Content | `transition-[opacity,transform] duration-200 ease-[var(--ease-out)]`; change `duration-300` viewport-false variant to `duration-200` |
| Positioner | Prefer `transition-none` when `data-instant`, else keep position updates but **cap at 200ms** and `ease-[var(--ease-out)]`. If removing layout transition breaks alignment, keep `transition-[transform]` only if Base UI exposes transform positioning — otherwise leave positioner transition at **200ms** max and accept layout cost as library constraint. **Do not** use 350ms. |
| Popup | `transition-[opacity,transform] duration-200 ease-[var(--ease-out)]` — **drop `width,height` from the transition list** if popup still sizes correctly via instantaneous width/height with opacity/scale fade. If collapsing width without transition looks broken, keep width/height but duration **200ms** + `var(--ease-in-out)` (on-screen morph). |
| Start/end scale | Keep `scale-90` (0.9), not lower |
| Ending duration | `data-ending-style:duration-150` may stay (exit can be slightly snappier) |

Exact token values:

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (only if morphing size on-screen)
- Durations: **200ms** enter/move, **150ms** exit OK

Replace every `ease-[cubic-bezier(0.22,1,0.36,1)]` with `ease-[var(--ease-out)]`.
Replace every `duration-[0.35s]` with `duration-200`.

## Repo conventions to follow

- File: `src/components/ui/navigation-menu.tsx` only.
- No current page imports this — verify with `rg NavigationMenu src` after edits still compile.
- Match popup origin pattern already present: `origin-(--transform-origin)`.

## Steps

1. Open `src/components/ui/navigation-menu.tsx`.
2. Chevron (~74): scoped transform transition, 200ms, `var(--ease-out)`.
3. Content (~87): duration 200ms; easing token; keep translate activation-direction styles.
4. Positioner (~111): duration 200ms; easing token.
5. Popup (~116): duration 200ms; prefer transitioning opacity+transform only; keep scale-90 start/end.
6. Trigger/link: apply plan 007 allowlist if not already.
7. If you have a spare route, mount a temporary NavigationMenu to feel-check; otherwise rely on unit render via build.

## Boundaries

- Do NOT wire NavigationMenu into `site-nav` in this plan.
- Do NOT add dependencies.
- Do NOT change link structure or viewport prop defaults beyond motion classes.
- If dropping width/height transition clearly breaks the viewport animation, restore width/height at 200ms and note it in the PR/commit message — do not return to 350ms.

## Verification

- **Mechanical**: `rg '0\\.35s|cubic-bezier\\(0\\.22' src/components/ui/navigation-menu.tsx` → no matches. tsc + build.
- **Feel check** (mount a minimal harness or Story-less page if needed):
  - Open submenu: ≤200ms, ease-out, origin from trigger.
  - Switch between triggers: content swap not sluggish.
  - Chevron rotates in 200ms.
  - Reduced-motion: large movement suppressed by plan 004.
- **Done when**: no 350ms durations or one-off 0.22,1,0.36,1 curves remain in this file; scales stay ≥0.9.

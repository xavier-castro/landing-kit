# 002 — Sheet slides from edge with drawer easing

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: HIGH
- **Category**: Easing & duration + Physicality
- **Estimated scope**: 1 file (`sheet.tsx`), ~1 class string
- **Depends on**: `003-motion-tokens` for `--ease-drawer`. If 003 not done, inline `cubic-bezier(0.32, 0.72, 0, 1)`.

## Problem

Mobile nav uses the Sheet. It hops 2.5rem and uses the wrong curve for enter/exit.

```tsx
/* src/components/ui/sheet.tsx:54 — current SheetContent className (compressed) */
"fixed z-50 … transition duration-200 ease-in-out
 data-ending-style:opacity-0 data-starting-style:opacity-0
 … data-[side=bottom]:data-ending-style:translate-y-[2.5rem]
 … data-[side=bottom]:data-starting-style:translate-y-[2.5rem]
 … data-[side=left]:data-ending-style:translate-x-[-2.5rem]
 … data-[side=left]:data-starting-style:translate-x-[-2.5rem]
 … data-[side=right]:data-ending-style:translate-x-[2.5rem]
 … data-[side=right]:data-starting-style:translate-x-[2.5rem]
 … data-[side=top]:data-ending-style:translate-y-[-2.5rem]
 … data-[side=top]:data-starting-style:translate-y-[-2.5rem] …"
```

Issues:

1. `ease-in-out` on enter/exit feels sluggish at the start (ease-in character). Drawers want a strong ease-out / iOS-like drawer curve.
2. `transition` (shorthand) ≈ transition-all — animates more than transform/opacity.
3. `2.5rem` is not a full off-screen exit; the panel should leave via **percentage of its own size** (`translateX(100%)` / `translateY(100%)`).
4. Overlay at line 29 is already correct (`transition-opacity duration-150`) — leave it.

Used by: `src/components/chrome/site-nav.tsx` (mobile menu, `side="right"`).

## Target

Replace the SheetContent motion-related classes with:

```tsx
/* target — motion portion of SheetContent className */
"… transition-[transform,opacity] duration-300 ease-[var(--ease-drawer)]
 data-ending-style:opacity-0 data-starting-style:opacity-0
 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t
 data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full
 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r
 data-[side=left]:data-ending-style:-translate-x-full data-[side=left]:data-starting-style:-translate-x-full
 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l
 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full
 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b
 data-[side=top]:data-ending-style:-translate-y-full data-[side=top]:data-starting-style:-translate-y-full
 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm"
```

Exact values:

- Properties: `transform`, `opacity` only
- Duration: `300ms` (drawer budget 200–500ms; 300 is the calm default)
- Easing: `var(--ease-drawer)` → `cubic-bezier(0.32, 0.72, 0, 1)`
- Offsets: full edge via `translate-x-full` / `-translate-x-full` / `translate-y-full` / `-translate-y-full` (Tailwind = 100%)
- Keep layout/position/border/size classes unchanged
- Keep Base UI `data-starting-style` / `data-ending-style` pattern (interruptible CSS transitions)

If Tailwind v4 in this project does not resolve `translate-x-full` under `data-[side=right]:data-starting-style:`, use arbitrary values:

- right start/end: `translate-x-[100%]`
- left start/end: `translate-x-[-100%]`
- bottom: `translate-y-[100%]`
- top: `translate-y-[-100%]`

## Repo conventions to follow

- Sheet is Base UI Dialog re-export in `src/components/ui/sheet.tsx`.
- Overlay already demonstrates scoped transitions — match that discipline.
- Site nav usage: `src/components/chrome/site-nav.tsx` — do not change nav markup unless required for testing.

## Steps

1. Open `src/components/ui/sheet.tsx`.
2. Leave `SheetOverlay` (lines ~24–34) unchanged.
3. Edit only the long `className` on `SheetPrimitive.Popup` inside `SheetContent` (~line 54):
   - Replace `transition duration-200 ease-in-out` with `transition-[transform,opacity] duration-300 ease-[var(--ease-drawer)]`
   - Replace every `translate-*-\[2.5rem\]` / `translate-x-\[-2.5rem\]` pair with the full-edge equivalents above.
4. Preserve `data-slot`, `data-side`, close button, header/footer/title APIs.
5. Manually smoke-test mobile nav at ≤1024px width.

## Boundaries

- Do NOT change Dialog / AlertDialog (separate overlays; optional follow-up).
- Do NOT add spring libraries.
- Do NOT change z-index, width (`w-3/4`, `sm:max-w-sm`), or backdrop blur.
- Do NOT animate `width`/`height`/`top`/`left`.
- If Sheet API differs from commit `2a4011a`, STOP and report.

## Verification

- **Mechanical**: `pnpm exec tsc --noEmit`; `pnpm run build`.
- **Feel check**:
  - Resize to mobile, open hamburger: panel enters fully from the **right** edge (not a 40px hop).
  - Close: exits the **same** edge.
  - Open/close rapidly: motion retargets mid-flight (CSS transition), no flicker restart.
  - DevTools 10% playback: transform path is continuous from off-canvas to settled.
  - Overlay fades ~150ms independently.
  - After plan 004: under reduced motion, translate should soften/drop while opacity remains.
- **Done when**: no `2.5rem` translate remains; no bare `ease-in-out` on SheetContent; duration is 300ms with drawer easing.

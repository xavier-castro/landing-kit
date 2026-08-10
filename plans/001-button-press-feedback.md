# 001 — Add real button press scale; kill `transition-all`

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: HIGH
- **Category**: Physicality & Performance
- **Estimated scope**: 1 file, ~5 lines
- **Depends on**: `003-motion-tokens` (uses `var(--ease-out)` / duration tokens). If 003 is not done, hardcode `cubic-bezier(0.23, 1, 0.32, 1)` and `160ms` inline in the class string instead.

## Problem

Every CTA, icon button, and assistant FAB inherits weak press feedback and a performance footgun.

```tsx
/* src/components/ui/button.tsx:7 — current (excerpt of cva base string) */
"… transition-all outline-none select-none … active:not-aria-[haspopup]:translate-y-px …"
```

- `transition-all` animates unintended properties (border, ring, box-shadow) off the compositor path.
- Active feedback is only a 1px translate — not the subtle scale press the product needs.
- Frequency: tens of presses per session on a marketing site; feedback must stay ≤160ms and subtle.

## Target

```tsx
/* src/components/ui/button.tsx — target cva base (relevant tokens only) */
"… transition-[transform,background-color,border-color,color,box-shadow,opacity] duration-150 ease-[var(--ease-out)] outline-none select-none … active:not-aria-[haspopup]:scale-[0.97] …"
```

Exact values:

- Press scale: `0.97` (allowed range 0.95–0.98)
- Duration: `150ms` (budget 100–160ms for press feedback)
- Easing: `var(--ease-out)` which must resolve to `cubic-bezier(0.23, 1, 0.32, 1)` after plan 003
- Remove `active:…translate-y-px` (scale replaces it)
- Do **not** change variants, sizes, radius, or focus-ring classes

`link` variant stays without scale press (text link). Ensure scale does not apply when `variant === "link"` — the active selector already uses `active:not-aria-[haspopup]:…`; additionally, add `active:data-[variant=link]:scale-100` only if the Button sets a variant data attribute. Prefer scoping:

```tsx
// If no data-variant is set on the DOM node, keep:
// active:not-aria-[haspopup]:scale-[0.97]
// and for link variant string, append: "active:scale-100"
```

In the `link` variant class string, append `active:scale-100` so the press scale is neutralized.

## Repo conventions to follow

- Button styles live only in `src/components/ui/button.tsx` via `class-variance-authority`.
- Motion tokens live in `src/styles/globals.css` (`--ease-out`, `--motion-fast`).
- Prefer Tailwind arbitrary property `ease-[var(--ease-out)]` over inventing a new utility.
- Exemplar of property-scoped transition already in tree: `src/components/ui/sheet.tsx:29` uses `transition-opacity duration-150`.

## Steps

1. Open `src/components/ui/button.tsx`.
2. In the `buttonVariants` base string (line ~7), replace:
   - `transition-all` → `transition-[transform,background-color,border-color,color,box-shadow,opacity] duration-150 ease-[var(--ease-out)]`
   - `active:not-aria-[haspopup]:translate-y-px` → `active:not-aria-[haspopup]:scale-[0.97]`
3. On the `link` variant string, append ` active:scale-100` so text links do not shrink on press.
4. Do not touch size/variant colors otherwise.
5. Run verification.

## Boundaries

- Do NOT edit other UI primitives (those are plan 007).
- Do NOT add Framer Motion / new dependencies.
- Do NOT change button radius, heights, or brand colors.
- Do NOT wrap Button in extra DOM for animation.
- If the base string no longer matches (shadcn overwrite), STOP and report drift vs commit `2a4011a`.

## Verification

- **Mechanical**: `pnpm exec tsc --noEmit` exits 0. `pnpm run build` succeeds.
- **Feel check**:
  - Click primary/outline/secondary/ghost buttons: press scales to ~97% and releases in ≤160ms; feels immediate, not bouncy.
  - Spam-click: animation retargets (CSS transition), never restarts from a keyframe zero.
  - Link-styled buttons (`variant="link"`) do not scale.
  - DevTools → Animations → 10% playback: only transform (and color if hovering) move; layout width/height stay put.
  - `prefers-reduced-motion: reduce`: after plan 004, scale may soften; until then, scale at 0.97 is acceptable (tiny).
- **Done when**: no `transition-all` or `translate-y-px` remains in `button.tsx`; press scale is visible at 0.97 for non-link variants.

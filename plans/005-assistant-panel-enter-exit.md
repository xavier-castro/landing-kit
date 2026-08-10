# 005 — Animate assistant panel open/close from the FAB

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: MEDIUM
- **Category**: Missed opportunity (Preventing a jarring change + Spatial consistency)
- **Estimated scope**: 1 file (`assistant-widget.tsx`), ~40 lines
- **Depends on**: `003-motion-tokens`; benefits from `004-reduced-motion` (`.motion-panel` hook)

## Problem

The floating assistant panel teleports.

```tsx
/* src/components/assistant/assistant-widget.tsx:37-38 — current */
{open ? (
  <div className="panel-shadow flex h-[min(28rem,70vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground">
```

- Conditional mount with zero enter/exit motion.
- No spatial relationship to the FAB below it (`fixed right-4 bottom-4`).
- Frequency: occasional — eligible for standard UI motion (≤300ms).

Also messages appear with no enter (optional micro-polish in same file; keep panel as primary scope).

## Target

Keep React state, but:

1. **Always render** the panel container when animating out, OR use CSS `@starting-style` with a presence attribute. Prefer a small controlled pattern without new deps:

```tsx
/* target pattern — CSS transition + data-open, keep mounted briefly on close */
const [open, setOpen] = useState(false)
const [present, setPresent] = useState(false)

useEffect(() => {
  if (open) {
    setPresent(true)
    return
  }
  // allow exit transition to finish
  if (!present) return
  const t = window.setTimeout(() => setPresent(false), 200)
  return () => window.clearTimeout(t)
}, [open, present])
```

When `present` is false, render nothing. When `present` is true, render panel with:

```tsx
<div
  data-open={open ? "" : undefined}
  className={cn(
    "motion-panel panel-shadow flex h-[min(28rem,70vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground",
    "origin-bottom-right",
    "transition-[transform,opacity] duration-200 ease-[var(--ease-out)]",
    "motion-safe:data-[open]:translate-y-0 motion-safe:data-[open]:scale-100 motion-safe:data-[open]:opacity-100",
    "motion-safe:translate-y-2 motion-safe:scale-95 motion-safe:opacity-0",
    // When open attribute present, settled state wins via data-[open]:…
  )}
>
```

**Simpler reliable target** (preferred — fewer specificity fights):

```tsx
className={cn(
  "motion-panel panel-shadow … origin-bottom-right",
  "transition-[transform,opacity] duration-200 ease-[var(--ease-out)] will-change-transform",
  open
    ? "translate-y-0 scale-100 opacity-100"
    : "translate-y-2 scale-[0.96] opacity-0 pointer-events-none",
)}
```

Exact values:

- Enter/exit duration: **200ms**
- Easing: `var(--ease-out)` → `cubic-bezier(0.23, 1, 0.32, 1)`
- Hidden state: `opacity: 0`, `transform: translateY(8px) scale(0.96)` (`translate-y-2` = 8px, `scale-[0.96]`)
- Shown state: `opacity: 1`, `translateY(0) scale(1)`
- `transform-origin: bottom right` (`origin-bottom-right`) — grows from FAB corner
- **Never** `scale(0)`
- Exit delay unmount: **200ms** (match duration)
- `pointer-events-none` while closed-but-present so it cannot intercept clicks during exit

Optional message enter (same PR only if trivial):

```tsx
className={cn(
  "…",
  "animate-in fade-in-0 slide-in-from-bottom-1 duration-150",
)}
```

on each bubble — skip if it risks double-animating on re-render; messages already have stable `key={message.id}`.

## Repo conventions to follow

- Assistant lives in `src/components/assistant/assistant-widget.tsx`.
- Use existing `Button`, `Input`, `ScrollArea`, `Spinner`, `cn`.
- Class `motion-panel` is the reduced-motion hook from plan 004.
- No new animation libraries.

## Steps

1. Open `src/components/assistant/assistant-widget.tsx`.
2. Add `present` state + `useEffect` for delayed unmount as in Target (or equivalent keep-mounted-while-exiting pattern).
3. Replace `{open ? ( <div…> ) : null}` with `{present ? ( <div className={cn(… open ? shown : hidden)} …> ) : null}`.
4. Keep FAB button outside the panel; it always stays mounted.
5. Ensure `aria-expanded={open}` remains accurate on the FAB.
6. Do not change chat/API logic.

## Boundaries

- Do NOT add framer-motion / @radix presence.
- Do NOT change `/api/chat` or message schema.
- Do NOT move the FAB position (`right-4 bottom-4`).
- Do NOT block send/input focus for the sake of animation.
- If `useChat` API differs, leave it; only motion wrapper changes.

## Verification

- **Mechanical**: `pnpm exec tsc --noEmit`; build.
- **Feel check**:
  - Click “Ask us”: panel eases up from bottom-right over 200ms (opacity + slight scale/translate), not a hard pop.
  - Close (X or toggle): exits toward the FAB, then unmounts after ~200ms.
  - Spam toggle: no stuck invisible panel intercepting clicks; no flash of full-opacity panel.
  - DevTools 10%: transform-origin is bottom-right.
  - Reduced-motion (plan 004): opacity-only ~150ms, no large translate/scale.
- **Done when**: panel never hard-cuts in or out; origin is bottom-right; duration 200ms ease-out; chat still works.

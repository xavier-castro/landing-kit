# 006 — Accordion open/close via interruptible height transition

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: MEDIUM
- **Category**: Interruptibility + Performance
- **Estimated scope**: 1 file (`accordion.tsx`), ~15 lines
- **Depends on**: `003-motion-tokens` (duration/easing)

## Problem

FAQ accordion uses keyframe animations and layout height jumps that restart when toggled quickly.

```tsx
/* src/components/ui/accordion.tsx:55-62 — current */
<AccordionPrimitive.Panel
  data-slot="accordion-content"
  className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
  {...props}
>
  <div
    className={cn(
      "h-(--accordion-panel-height) pt-0 pb-2.5 data-ending-style:h-0 data-starting-style:h-0 …",
      className
    )}
  >
```

Issues:

1. `animate-accordion-down/up` are **keyframes** — not interruptible; rapid toggles restart from zero.
2. Dual system: keyframes on Panel + `data-*-style:h-0` on inner div — redundant and harder to reason about.
3. Height animation is layout-taxing; acceptable for accordion if transition-based and short, but keyframes make it worse.

Used by: `src/components/sections/faq.tsx`.

## Target

Prefer Base UI’s CSS variable height with a **transition** (no keyframe utilities):

```tsx
/* target AccordionContent */
function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(
        "overflow-hidden text-sm",
        "h-(--accordion-panel-height)",
        "transition-[height,opacity] duration-200 ease-[var(--ease-out)]",
        "data-starting-style:h-0 data-ending-style:h-0",
        "data-starting-style:opacity-0 data-ending-style:opacity-0",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4"
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}
```

Exact values:

- Remove `data-open:animate-accordion-down` and `data-closed:animate-accordion-up` entirely.
- Duration: **200ms**
- Easing: `var(--ease-out)` → `cubic-bezier(0.23, 1, 0.32, 1)`
- Properties: `height`, `opacity` (height is required for accordion; keep duration short)
- Starting/ending: `h-0` + `opacity-0` via Base UI `data-starting-style` / `data-ending-style` on the **same** element that owns `h-(--accordion-panel-height)`
- Inner wrapper: padding/content only — **no** height transition classes

Also fix trigger `transition-all` while here (overlaps plan 007):

```tsx
/* AccordionTrigger className */
"… transition-colors outline-none …"
```

## Repo conventions to follow

- Accordion is Base UI in `src/components/ui/accordion.tsx`.
- FAQ section only consumes public exports — do not change `faq.tsx` unless API breaks.
- Reduced-motion plan 004 already targets `[data-slot="accordion-content"]`.

## Steps

1. Open `src/components/ui/accordion.tsx`.
2. Rewrite `AccordionContent` as in Target: drop keyframe classes; move height + transition onto `Panel`; simplify inner div.
3. Change trigger `transition-all` → `transition-colors` (or `transition-[color,text-decoration-color]`).
4. Manually toggle FAQ items rapidly on `/#faq`.
5. Confirm open panel still shows full content (no clipped text, no stuck `h-0`).

## Boundaries

- Do NOT replace Base UI Accordion with a custom disclosure.
- Do NOT add Framer `AnimatePresence`.
- Do NOT animate width/margin/padding for expand.
- Do NOT change FAQ copy or default open item in `faq.tsx` unless needed for demo.
- If `--accordion-panel-height` is missing at runtime after edit, STOP — Base UI must still inject it; check Panel is the height owner.

## Verification

- **Mechanical**: tsc + build.
- **Feel check**:
  - `/#faq`: expand/collapse feels ~200ms ease-out, content not clipped mid-open.
  - Spam a single item: height eases from current value (interruptible), no jump-to-zero keyframe restart.
  - Multiple items if `multiple` allowed — no layout explosion.
  - Reduced-motion: shorter/opacity-biased per plan 004.
  - DevTools Performance: brief layout on toggle is OK; no continuous keyframe thrash.
- **Done when**: no `animate-accordion-*` classes remain; panel uses transition on height/opacity; rapid toggle feels smooth.

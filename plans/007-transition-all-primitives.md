# 007 — Replace `transition-all` on UI primitives

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: LOW
- **Category**: Performance
- **Estimated scope**: ~8 files, one class token each
- **Depends on**: none strictly; align durations with `003-motion-tokens` where a duration is added
- **Note**: `button.tsx` is owned by plan **001** — skip button here if 001 already landed.

## Problem

Bare `transition-all` forces the browser to animate every changing property (including layout-adjacent ones) and is a standing performance smell.

Occurrences at commit `2a4011a`:

| File | Line | Current snippet |
| --- | --- | --- |
| `src/components/ui/button.tsx` | 7 | `transition-all` (plan 001) |
| `src/components/ui/badge.tsx` | 8 | `transition-all` |
| `src/components/ui/toggle.tsx` | 7 | `transition-all` |
| `src/components/ui/tabs.tsx` | 59 | `transition-all` |
| `src/components/ui/switch.tsx` | 19 | `transition-all` |
| `src/components/ui/accordion.tsx` | 36 | `transition-all` (also 006) |
| `src/components/ui/progress.tsx` | 46 | `transition-all` |
| `src/components/ui/navigation-menu.tsx` | 59, 132 | `transition-all` (also 008) |

## Target

Replace each with a **property allowlist** appropriate to what actually changes:

| File | Replace `transition-all` with |
| --- | --- |
| `badge.tsx` | `transition-[color,background-color,border-color,box-shadow,opacity]` |
| `toggle.tsx` | `transition-[color,background-color,border-color,box-shadow,opacity]` |
| `tabs.tsx` (TabsTrigger) | `transition-[color,background-color,border-color,box-shadow,opacity]` — keep existing `after:transition-opacity` as-is |
| `switch.tsx` (root) | `transition-[background-color,border-color,box-shadow]` — thumb already has `transition-transform` |
| `accordion.tsx` trigger | `transition-colors` (if 006 not done yet) |
| `progress.tsx` indicator | `transition-[width] duration-200 ease-[var(--ease-out)]` — progress width is the intentional animated prop; if width transition is undesired for perf, use `transition-none` and accept stepped updates. **Preferred:** keep width transition at 200ms ease-out for determinate bars (state indication). |
| `navigation-menu.tsx` trigger + link | `transition-[color,background-color,box-shadow,opacity]` |

Do **not** add durations unless missing and hover feels instant-cut; color hovers may use default ~150ms or `duration-150 ease-[ease]` (hover/color → standard `ease` per AUDIT).

Exact hover guidance from AUDIT:

- Hover / color change → **`ease`** (CSS default ease is fine): `duration-150 ease`

Example badge target fragment:

```tsx
"… transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease …"
```

## Repo conventions to follow

- shadcn primitives under `src/components/ui/*`.
- Prefer matching the scoped style already used in `scroll-area.tsx` (`transition-[color,box-shadow]`) and `input.tsx` (`transition-colors`).

## Steps

1. `rg -n 'transition-all' src/components/ui` and process each file in the table.
2. Skip `button.tsx` if plan 001 already removed it.
3. Skip accordion trigger if plan 006 already changed it.
4. Skip navigation-menu if you will do plan 008 in the same session — still remove `transition-all` there either here or in 008, not leave it.
5. Run `rg 'transition-all' src/components/ui` — expect **zero** hits when 001+007(+006/008) complete.
6. tsc + build.

## Boundaries

- Do NOT restyle colors, radii, or sizes.
- Do NOT alter animation enter/exit classes (`animate-in`, etc.).
- Do NOT touch `src/components/sections/*` or chrome except via shared primitives.
- Do NOT introduce `transition: all` in CSS files as a “fix.”

## Verification

- **Mechanical**: `rg 'transition-all' src/components/ui` → no matches (after 001). `pnpm exec tsc --noEmit`.
- **Feel check**: hover badge/toggle/tabs — color still eases ~150ms; switch thumb still slides via its own `transition-transform`; progress bar width eases if value changes.
- **Done when**: no `transition-all` under `src/components/ui`.

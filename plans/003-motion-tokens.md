# 003 — Install strong shared motion tokens

- **Status**: DONE
- **Commit**: 2a4011a
- **Severity**: MEDIUM
- **Category**: Cohesion & tokens
- **Estimated scope**: 1–2 files (`globals.css`; optional note in `brand-variables.css`)
- **Depends on**: none (foundation — run first)

## Problem

Motion tokens exist but are weak, unused, and disconnected from components.

```css
/* src/styles/globals.css:124-128 — current */
--motion-fast: var(--brand-motion-duration-fast);
--motion-mid: var(--brand-motion-duration-mid);
--motion-slow: var(--brand-motion-duration-slow);
--ease-out: var(--brand-motion-ease-out);
--ease-in-out: var(--brand-motion-ease-in-out);
```

```css
/* src/styles/brand-variables.css:75-79 — current brand source */
--brand-motion-duration-fast: 0.1s;
--brand-motion-duration-mid: 0.2s;
--brand-motion-duration-slow: 0.3s;
--brand-motion-ease-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);
--brand-motion-ease-out: cubic-bezier(0.215, 0.61, 0.355, 1);
```

Problems:

1. Brand ease-out/in-out are ant-design defaults — too soft for deliberate UI.
2. No drawer curve token.
3. Tokens are not in `@theme inline`, so Tailwind cannot see `ease-out` as a theme key easily via `var(--ease-out)` is OK as arbitrary, but durations should also be first-class.
4. Components still hardcode `ease-in-out`, `duration-200`, `cubic-bezier(0.22,1,0.36,1)` (navigation-menu).

Personality: calm marketing kit — strong ease-out, no bounce tokens required.

## Target

In `src/styles/globals.css` `:root` block, **replace** the motion helper lines with strong AUDIT values (do not keep pointing at weak brand easings for UI):

```css
/* src/styles/globals.css :root — target motion tokens */
--motion-fast: 100ms;   /* press, micro */
--motion-mid: 200ms;    /* tooltips, small UI */
--motion-slow: 300ms;   /* drawers upper calm default */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

Also expose them in `@theme inline` so utilities can reference theme keys if desired:

```css
/* inside @theme inline { … } */
--ease-out: var(--ease-out); /* careful: avoid circular ref */

/* Prefer distinct theme names: */
--ease-brand-out: var(--ease-out);
--ease-brand-in-out: var(--ease-in-out);
--ease-brand-drawer: var(--ease-drawer);
--duration-motion-fast: var(--motion-fast);
--duration-motion-mid: var(--motion-mid);
--duration-motion-slow: var(--motion-slow);
```

**Simpler preferred approach** (pick this if unsure): keep tokens only on `:root` as listed in the first block; components use `ease-[var(--ease-out)]` and `duration-300`. Do **not** create circular `@theme` aliases.

Optional: leave `brand-variables.css` brand motion values alone (design-system export fidelity) and document in a one-line comment above globals tokens:

```css
/* UI motion (AUDIT). Brand export curves stay in brand-variables.css for non-UI artifacts. */
```

Do **not** change colors, radius, or layout tokens in this plan.

## Repo conventions to follow

- Single token source for app chrome: `src/styles/globals.css`.
- Brand export file `src/styles/brand-variables.css` is generated-style — prefer not rewriting its ease curves so future design-system drops don't fight UI tokens.
- Downstream plans (001, 002, 004–008) consume `var(--ease-out)`, `var(--ease-drawer)`, `var(--motion-*)`.

## Steps

1. Open `src/styles/globals.css`.
2. Locate `:root` motion helpers (~lines 124–128).
3. Replace with the six declarations in **Target** (`--motion-fast/mid/slow`, `--ease-out`, `--ease-in-out`, `--ease-drawer`) using the exact cubic-beziers above.
4. Add the short comment distinguishing UI motion from brand export curves.
5. Do not modify `@layer base` or utilities in this plan except if a token name collision forces a rename (report it).
6. Grep the repo for `brand-motion-ease` usage in components — there should be none; if any, leave for later plans.

## Boundaries

- Do NOT change component class strings here (other plans).
- Do NOT add JS motion libraries.
- Do NOT delete `--brand-motion-*` from `brand-variables.css` (export fidelity).
- Do NOT introduce bounce/spring CSS variables.

## Verification

- **Mechanical**: `pnpm run build` succeeds (CSS must parse).
- **Static**: In DevTools on `:root`, computed `--ease-out` is `cubic-bezier(0.23, 1, 0.32, 1)`; `--ease-drawer` is `cubic-bezier(0.32, 0.72, 0, 1)`; durations are 100/200/300ms.
- **Feel check**: N/A alone — verified when 001/002 land.
- **Done when**: the six tokens exist on `:root` with exact AUDIT curves/durations; no component regressions from CSS parse errors.

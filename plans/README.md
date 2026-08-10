# Animation improvement plans

Produced by `improve-animations` against commit **`2a4011a`**.  
Read-only audit → self-contained executor plans. Implement with any agent via:

```text
improve-animations execute plans/00N-….md
```

or hand the file to a coding agent with instruction: *follow the plan exactly; do not improvise outside Boundaries*.

## Status

| # | Plan | Severity | Status | Depends on |
| --- | --- | --- | --- | --- |
| 003 | [motion-tokens](./003-motion-tokens.md) | MEDIUM | DONE | — |
| 001 | [button-press-feedback](./001-button-press-feedback.md) | HIGH | DONE | 003 |
| 002 | [sheet-drawer-motion](./002-sheet-drawer-motion.md) | HIGH | DONE | 003 |
| 004 | [reduced-motion](./004-reduced-motion.md) | MEDIUM | DONE | 003 (soft) |
| 005 | [assistant-panel-enter-exit](./005-assistant-panel-enter-exit.md) | MEDIUM | DONE | 003, benefits from 004 |
| 006 | [accordion-interruptible-height](./006-accordion-interruptible-height.md) | MEDIUM | DONE | 003 |
| 007 | [transition-all-primitives](./007-transition-all-primitives.md) | LOW | DONE | 001 for button skip |
| 008 | [navigation-menu-motion-budget](./008-navigation-menu-motion-budget.md) | LOW | DONE | 003 |

## Recommended execution order

```text
003 → 001 → 002 → 004 → 005 → 006 → 007 → 008
```

Rationale:

1. **003** installs the cubic-beziers and durations every later plan references.
2. **001 / 002** are the highest-leverage user-visible fixes (CTA press + mobile nav).
3. **004** globally softens motion before/while overlays settle.
4. **005 / 006** fix teleporting product surfaces (assistant, FAQ).
5. **007 / 008** are polish / kit hygiene (008 not even mounted today).

## Parallelism

- After **003**: **001**, **002**, and **004** can run in parallel (different files).
- **005** and **006** can run in parallel after **003**.
- **007** should wait until **001** (and ideally **006**) so it does not fight in-flight class edits on the same strings.
- **008** is independent after **003**; lowest priority.

## Out of scope (deliberate)

- Hero choreography / marketing staggers
- Route transition animations
- Re-enabling Canvas `Liquid` on the hero
- Adding Framer Motion / React Spring

## Personality reminder for executors

Calm marketing shell: strong ease-out, no bounce, UI ≤300ms, animate `transform`/`opacity` unless accordion height truly requires it.

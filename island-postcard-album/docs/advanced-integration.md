# Island Postcard Album: advanced native integration

## Ownership and accepted state

Draw writes stored caption and position back into controls, so typing without Save is discarded upon selection/layout/bookmark/move/undo redraw. Captions indexed by immutable postcard ID not position. Bookmark map is independent of undo history; same trimmed name overwrites snapshot, restore snapshots current model before applying copy. Selection and bookmark store are not undone. Same-position Move no-op; other accepted edits can snapshot even unchanged. Fixed CSS illustration sprite held source-only. No actual travel or persistence.

Selection restores focus and aria-pressed; commit caption explicitly before another redraw. Read stored state after actual commit, not the draft input.

[Source contract](../contracts/controls.json) and [native selector declarations](../types/component.d.ts) define actual markup. Current classic script expects unique document IDs; use authorized source in a dedicated document/iframe. No new runtime API. Dispatch actual native events; query generated children after redraw rather than holding stale references.

## Deterministic independent edge sequence

From fresh source:

1. `fill #caption Unsaved sample` → `#caption` value = `Unsaved sample`.
2. `named Select Orange Orchard` → `#caption` value = `Orange Orchard`.
3. `fill #caption Sample saved caption` → `#caption` value = `Sample saved caption`.
4. `click #save-caption` → `#undo` disabled = `False`.
5. `click #bookmark` → `#restore` disabled = `False`.
6. `click #undo` → `#caption` value = `Orange Orchard`.

[Edge-state fixture](../tests/fixtures/edge-state.json) records the expected transitions separately from the [existing example](../examples/index.html). Verify native text/count/disabled/value results at 930/390/320 CSS pixels and reduced-motion preference. New source-derived expectations are not actual hosted evidence; fixture does not activate any download or real-world action.

## Distribution and debugging

This chapter is held source-only for new strict v0.2.0: exact CSS references fixed original WebP sprite. Historical v0.1.0 artifacts and source gallery remain intact; no new coordinate/public npm submission.

If output differs, inspect actual field state, active filter and status before changing expected values. Repeat against authorized source, then review host markup/event compatibility. Preserve licensed source artwork boundaries and invented sample data. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md).

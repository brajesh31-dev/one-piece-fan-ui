# Pantry Shelf: advanced native integration

## Ownership and accepted state

Trimmed unique name case-insensitive across all shelves, integer count1–50; invalid duplicate rejected without mutation, accepted Add may leave previous error status. Remove deletes full record not one unit. Summary total counts quantities, not labels. No actual inventory or food handling.

Unique Remove name identifies row, focus can be lost after redraw. Check row quantity, total and status separately.

[Source contract](../contracts/controls.json) and [native selector declarations](../types/component.d.ts) define actual markup. Current classic script expects unique document IDs; use authorized source in a dedicated document/iframe. No new runtime API. Dispatch actual native events; query generated children after redraw rather than holding stale references.

## Deterministic independent edge sequence

From fresh source:

1. `click #add` → `#summary` text = `2 LABELLED ITEMS`.
2. `select #shelf Lower` → `#summary` text = `2 LABELLED ITEMS`.
3. `click #add` → `#status` text = `Invalid or duplicate label`.
4. `named Remove Tea` → `#summary` text = `0 LABELLED ITEMS`.
5. `fill #count 0` → `#summary` text = `0 LABELLED ITEMS`.
6. `click #add` → `#summary` text = `0 LABELLED ITEMS`.

[Edge-state fixture](../tests/fixtures/edge-state.json) records the expected transitions separately from the [existing example](../examples/index.html). Verify native text/count/disabled/value results at 930/390/320 CSS pixels and reduced-motion preference. The source suite passed this fixture across all three viewport widths; fixture does not activate any download or real-world action.

## Distribution and debugging

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

If output differs, inspect actual field state, active filter and status before changing expected values. Repeat against authorized source, then review host markup/event compatibility. Preserve licensed source artwork boundaries and invented sample data. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md).

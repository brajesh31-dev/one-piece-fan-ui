# Souvenir Tally: advanced native integration

## Ownership and accepted state

Fixed three quantities. Remove disabled for selected zero count; changing category redraws disabled flag without altering total. Add no explicit upper cap, no undo/reset or actual goods.

Use native selection event before testing disabled Remove; never call disabled handler directly. Global total differs from selected quantity.

[Source contract](../contracts/controls.json) and [native selector declarations](../types/component.d.ts) define actual markup. Current classic script expects unique document IDs; use authorized source in a dedicated document/iframe. No new runtime API. Dispatch actual native events; query generated children after redraw rather than holding stale references.

## Deterministic independent edge sequence

From fresh source:

1. `select #item Cloth pennant` → `#remove` disabled = `True`.
2. `click #add` → `#summary` text = `4 SOUVENIRS`.
3. `click #remove` → `#remove` disabled = `True`.
4. `select #item Shell card` → `#remove` disabled = `False`.

[Edge-state fixture](../tests/fixtures/edge-state.json) records the expected transitions separately from the [existing example](../examples/index.html). Verify native text/count/disabled/value results at 930/390/320 CSS pixels and reduced-motion preference. The source suite passed this fixture across all three viewport widths; fixture does not activate any download or real-world action.

## Distribution and debugging

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

If output differs, inspect actual field state, active filter and status before changing expected values. Repeat against authorized source, then review host markup/event compatibility. Preserve licensed source artwork boundaries and invented sample data. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md).

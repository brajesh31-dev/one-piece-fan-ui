# Coastal Palette: advanced native integration

## Ownership and accepted state

Four fixed initial swatches. Slot select zero-based, visible 1–4. Selecting slot never synchronizes independent color input. Set writes draft color, Swap exchanges selected and next while selection/color input stays unchanged, disabled last slot. No undo/export/material or contrast certification.

Read ordered hex output rather than assuming color well reflects current slot. Set is explicit commit.

[Source contract](../contracts/controls.json) and [native selector declarations](../types/component.d.ts) define actual markup. Current classic script expects unique document IDs; use authorized source in a dedicated document/iframe. No new runtime API. Dispatch actual native events; query generated children after redraw rather than holding stale references.

## Deterministic independent edge sequence

From fresh source:

1. `select #slot 3` → `#swap` disabled = `True`.
2. `fill #color #123456` → `#hex` text = `#226b98 · #b44b3b · #dca53e · #fff8e4`.
3. `click #set` → `#hex` text = `#226b98 · #b44b3b · #dca53e · #123456`.
4. `select #slot 2` → `#color` value = `#123456`.
5. `click #swap` → `#hex` text = `#226b98 · #b44b3b · #123456 · #dca53e`.

[Edge-state fixture](../tests/fixtures/edge-state.json) records the expected transitions separately from the [existing example](../examples/index.html). Verify native text/count/disabled/value results at 930/390/320 CSS pixels and reduced-motion preference. The source suite passed this fixture across all three viewport widths; fixture does not activate any download or real-world action.

## Distribution and debugging

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

If output differs, inspect actual field state, active filter and status before changing expected values. Repeat against authorized source, then review host markup/event compatibility. Preserve licensed source artwork boundaries and invented sample data. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md).

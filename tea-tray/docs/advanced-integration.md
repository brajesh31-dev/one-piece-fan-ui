# Tea Tray: advanced native integration

## Ownership and accepted state

Six decorative slots initial blue first/red fourth. Click writes chosen cup style or Empty, overwrite occupied does not increment count, duplicate colors allowed. Clear resets all, no actual beverage prep or service.

Named slot buttons include current color and focus restored after click; Clear redraw lacks explicit focus restore. Text occupied count independent of color.

[Source contract](../contracts/controls.json) and [native selector declarations](../types/component.d.ts) define actual markup. Current classic script expects unique document IDs; use authorized source in a dedicated document/iframe. No new runtime API. Dispatch actual native events; query generated children after redraw rather than holding stale references.

## Deterministic independent edge sequence

From fresh source:

1. `select #cup gold` → `#summary` text = `2/6 CUPS`.
2. `named Tray slot 1 blue` → `#summary` text = `2/6 CUPS`.
3. `select #cup ` → `#summary` text = `2/6 CUPS`.
4. `named Tray slot 1 gold` → `#summary` text = `1/6 CUPS`.
5. `click #clear` → `#summary` text = `0/6 CUPS`.

[Edge-state fixture](../tests/fixtures/edge-state.json) records the expected transitions separately from the [existing example](../examples/index.html). Verify native text/count/disabled/value results at 930/390/320 CSS pixels and reduced-motion preference. The source suite passed this fixture across all three viewport widths; fixture does not activate any download or real-world action.

## Distribution and debugging

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

If output differs, inspect actual field state, active filter and status before changing expected values. Repeat against authorized source, then review host markup/event compatibility. Preserve licensed source artwork boundaries and invented sample data. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md).

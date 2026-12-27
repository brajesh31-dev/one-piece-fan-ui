# Galley Tickets: advanced native integration

## Ownership and accepted state

Add monotonic fictional ticket IDs, normal append, front prepend (later front ahead of earlier). Complete shifts queue front into completion history; Undo prepends latest completed only, never undoes Add. IDs not reused, duplicates allowed. No real order or service.

Native select/front checkbox and controls; disabled Serve/Undo reflect queue/history separately. Read numbered order, not just count.

[Source contract](../contracts/controls.json) and [native selector declarations](../types/component.d.ts) define actual markup. Current classic script expects unique document IDs; use authorized source in a dedicated document/iframe. No new runtime API. Dispatch actual native events; query generated children after redraw rather than holding stale references.

## Deterministic independent edge sequence

From fresh source:

1. `click #add` → `#tickets .card:first-child` text = `1 · Tea`.
2. `press #first Space` → `#summary` text = `1 WAITING`.
3. `select #dish Fruit` → `#summary` text = `1 WAITING`.
4. `click #add` → `#tickets .card:first-child` text = `2 · Fruit`.
5. `click #add` → `#tickets .card:first-child` text = `3 · Fruit`.
6. `click #serve` → `#tickets .card:first-child` text = `2 · Fruit`.
7. `click #undo` → `#tickets .card:first-child` text = `3 · Fruit`.

[Edge-state fixture](../tests/fixtures/edge-state.json) records the expected transitions separately from the [existing example](../examples/index.html). Verify native text/count/disabled/value results at 930/390/320 CSS pixels and reduced-motion preference. The source suite passed this fixture across all three viewport widths; fixture does not activate any download or real-world action.

## Distribution and debugging

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

If output differs, inspect actual field state, active filter and status before changing expected values. Repeat against authorized source, then review host markup/event compatibility. Preserve licensed source artwork boundaries and invented sample data. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md).

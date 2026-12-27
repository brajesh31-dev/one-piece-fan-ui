# Pantry Shelf: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add the initial Tea label of two units, then reject its duplicate.

Expected result: `#summary` contains `2 LABELLED ITEMS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/pantry-shelf.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=pantry-shelf node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native number and select; shelf columns display labels and explicit Remove buttons. Count reflects units not number of rows.

A reliable reproduction uses this sequence: Add Tea (2), duplicate reject. Add a new label to Lower, remove Tea; only new label count remains. Blank name, zero or fraction count rejected.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export or warehouse/food logistics.

### Additional state-specific diagnosis

Trimmed unique name case-insensitive across all shelves, integer count1–50; invalid duplicate rejected without mutation, accepted Add may leave previous error status. Remove deletes full record not one unit. Summary total counts quantities, not labels. No actual inventory or food handling. Unique Remove name identifies row, focus can be lost after redraw. Check row quantity, total and status separately. See [edge-state fixture](../tests/fixtures/edge-state.json).

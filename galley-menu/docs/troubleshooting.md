# Galley Menu: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Select Citrus plate and Tea tray; count the two fictional cards.

Expected result: `#summary` contains `2 MENU CARDS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/galley-menu.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=galley-menu node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named native buttons with aria-pressed; redraw does not explicitly preserve focus. Use Tab to navigate and inspect pressed state. This is not a food service.

A reliable reproduction uses this sequence: Select Citrus plate, Tea tray; export array in that order. Toggle Citrus off, count one. Clear count zero and disabled export.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. galley-menu.json array of selected strings, no nutrition data.

### Additional state-specific diagnosis

Fixed five cards toggle Set. Clear resets. Export disabled empty; local array current insertion order (unselect/reselect puts last). No real orders/food/dietary recommendations; no new fixture download. Named pressed buttons recreated, focus may be lost; selection count/disabled export distinct outputs. See [edge-state fixture](../tests/fixtures/edge-state.json).

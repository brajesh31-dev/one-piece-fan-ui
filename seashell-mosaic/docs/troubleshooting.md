# Seashell Mosaic: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Place one cream tile with mirror enabled; its paired tile fills.

Expected result: `#summary` contains `2/16 TILES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/seashell-mosaic.webp` exists in the illustrated source checkout; the verified GitHub exact JS/CSS and vetted type-only v0.2.0 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=seashell-mosaic node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Generated button names include position/token, focus restored after activation. Undo disabled when empty history. Mirror only affects future placements.

A reliable reproduction uses this sequence: With mirror checked click Tile 1 empty: two filled cream tiles (1 and 4). Undo empties both. Disable mirror, choose another token and fill one; Undo one change.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, persistence or physical mosaic fabrication.

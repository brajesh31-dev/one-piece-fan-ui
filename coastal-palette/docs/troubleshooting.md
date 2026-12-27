# Coastal Palette: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Replace the first swatch then swap it with the second.

Expected result: `#hex` contains `#b44b3b · #008877 · #dca53e · #fff8e4`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/coastal-palette.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=coastal-palette node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native select/color controls; visible hex strings express colors beyond swatch. No actual copy button despite hex readout; manual text selection only.

A reliable reproduction uses this sequence: Set first to #008877 then Swap: #b44b3b · #008877 · #dca53e · #fff8e4. Choose final slot: Swap disabled. Switch back; selecting alone preserves strings.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No download or external clipboard call.

### Additional state-specific diagnosis

Four fixed initial swatches. Slot select zero-based, visible 1–4. Selecting slot never synchronizes independent color input. Set writes draft color, Swap exchanges selected and next while selection/color input stays unchanged, disabled last slot. No undo/export/material or contrast certification. Read ordered hex output rather than assuming color well reflects current slot. Set is explicit commit. See [edge-state fixture](../tests/fixtures/edge-state.json).

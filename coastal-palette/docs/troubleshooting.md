# Coastal Palette: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Replace the first swatch then swap it with the second.

Expected result: `#hex` contains `#b44b3b · #008877 · #dca53e · #fff8e4`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/coastal-palette.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=coastal-palette node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native select/color controls; visible hex strings express colors beyond swatch. No actual copy button despite hex readout; manual text selection only.

A reliable reproduction uses this sequence: Set first to #008877 then Swap: #b44b3b · #008877 · #dca53e · #fff8e4. Choose final slot: Swap disabled. Switch back; selecting alone preserves strings.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No download or external clipboard call.

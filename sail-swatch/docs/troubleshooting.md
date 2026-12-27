# Sail Swatch: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Change only the decorative pattern and its first color.

Expected result: `#summary` contains `CHECK SWATCH`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/sail-swatch.webp` exists in the illustrated source checkout; the verified GitHub exact JS/CSS and vetted type-only v0.2.0 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=sail-swatch node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native color and select inputs; visual effect not a functional sail or design calculation. No separate border editing in model.

A reliable reproduction uses this sequence: Select Check then first color #ffcc00: summary CHECK SWATCH and style uses rgb(255,204,0). Switch motif and inspect preview.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No image export or real navigation.

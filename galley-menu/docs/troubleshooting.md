# Galley Menu: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Select Citrus plate and Tea tray; count the two fictional cards.

Expected result: `#summary` contains `2 MENU CARDS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/galley-menu.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=galley-menu node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named native buttons with aria-pressed; redraw does not explicitly preserve focus. Use Tab to navigate and inspect pressed state. This is not a food service.

A reliable reproduction uses this sequence: Select Citrus plate, Tea tray; export array in that order. Toggle Citrus off, count one. Clear count zero and disabled export.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. galley-menu.json array of selected strings, no nutrition data.

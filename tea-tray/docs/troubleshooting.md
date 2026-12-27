# Tea Tray: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Place the selected color in the currently empty second position.

Expected result: `#summary` contains `3/6 CUPS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/tea-tray.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=tea-tray node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Generated buttons labeled by position and color, focus restored after redraw. Select cup does not mutate tray until slot activation.

A reliable reproduction uses this sequence: Activate slot 2 (default blue), count 3/6. Select Empty and activate slot 1, count 2/6. Clear all gives 0/6.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export or actual beverage order.

### Additional state-specific diagnosis

Six decorative slots initial blue first/red fourth. Click writes chosen cup style or Empty, overwrite occupied does not increment count, duplicate colors allowed. Clear resets all, no actual beverage prep or service. Named slot buttons include current color and focus restored after click; Clear redraw lacks explicit focus restore. Text occupied count independent of color. See [edge-state fixture](../tests/fixtures/edge-state.json).

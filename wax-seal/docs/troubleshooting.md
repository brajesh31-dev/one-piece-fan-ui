# Wax Seal: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Switch to a square decorative seal and enter the ABC monogram.

Expected result: `#summary` contains `SQUARE SEAL`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/wax-seal.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=wax-seal node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native color picker and select plus labeled text input. Shape summary is textual; monogram no real authentication or wax fabrication.

A reliable reproduction uses this sequence: Switch to Square: rect exists, circle absent; edit ABC: text node is ABC. Change color, inspect fill; return Circle to restore geometry.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, official emblem, or actual document seal.

### Additional state-specific diagnosis

Shape Circle/Square selects SVG circle or rounded rect. Monogram raw literal text, no uppercase conversion or nonempty validation. Color updates fill only. No official seal/credential, physical wax procedure or export. Use actual monogram text and shape count; summary shape only. Native color well gives color selection independently. See [edge-state fixture](../tests/fixtures/edge-state.json).

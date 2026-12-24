# Souvenir Tally: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add a cloth pennant to the initial three fictional souvenirs.

Expected result: `#summary` contains `4 SOUVENIRS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/souvenir-tally.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=souvenir-tally node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native select and buttons with textual counts; check disabled state as well as total. No upper limit is coded; do not imply real inventory limits.

A reliable reproduction uses this sequence: Choose Cloth pennant: Remove disabled. Add once, total 4; remove back to total 3 and disabled. Selecting Paper charm changes target without changing count.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No purchase, currency or persistence.

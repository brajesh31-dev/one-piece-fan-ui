# Shell Catalog: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add the fictional Spiral specimen twice; the duplicate is rejected.

Expected result: `#summary` contains `1 SHELLS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/shell-catalog.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=shell-catalog node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named Remove button recreated on render, check focus after removal. Export disabled on empty; color shown as hex value.

A reliable reproduction uses this sequence: Add Spiral twice: one shell. Try SPIRAL or blank: rejection. Add different name, remove first, export only remaining rows.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. shell-catalog.json array of {name,color}; no specimen or location data.

### Additional state-specific diagnosis

Trim nonempty name, case-insensitive uniqueness regardless color. Reject invalid/duplicate without mutation. Remove exact row; accepted Add leaves input and previous error status. Explicit Export enabled only nonempty writes local array name/color; no actual classification/export performed. Unique named Remove buttons are recreated; no focus restore. Inspect count/export disabled separately from potentially stale status. See [edge-state fixture](../tests/fixtures/edge-state.json).

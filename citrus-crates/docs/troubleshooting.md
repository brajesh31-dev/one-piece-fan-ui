# Citrus Crates: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Divide twelve paper tokens into imaginary six-slot crates.

Expected result: `#summary` contains `2 CRATES · 0 FREE SLOTS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/citrus-crates.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=citrus-crates node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native number inputs and textual summary. Distinguish invalid from zero. Bars decorative, not actual stock.

A reliable reproduction uses this sequence: Initial 17/6 gives 3 crates, 1 free. Change tokens to 12: 2 and 0. Capacity zero or blank tokens: INVALID and empty cards. Zero valid tokens yields zero crates.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, physical storage or capacity recommendation.

### Additional state-specific diagnosis

Tokens integer 0–120, capacity1–12. Blank token explicitly invalid, invalid clears cards. Explicit zero valid zero crates and zero free slots. Valid count ceiling division and free slots derived. Fictional sticker/token packing, not actual food transport/storage. Read summary and card count; invalid and zero differ even when both display no cards. Partial fill visual not necessary. See [edge-state fixture](../tests/fixtures/edge-state.json).

# Recipe Card Tokens: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Scale the decorative recipe-card sticker set to three.

Expected result: `#summary` contains `15 STICKERS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/recipe-card-tokens.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=recipe-card-tokens node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native numeric controls, output visible; invalid and zero distinct. Decorative paper tokens, not recipe scaling for consumption.

A reliable reproduction uses this sequence: Initial 10 stickers; sets 3 => 15. Enter 0 sets then INVALID; restore 2 and set zero stickers per category (valid, zero total).

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, recipe or dietary guidance.

### Additional state-specific diagnosis

DOM numeric input order sets/citrus/tea. All nonnegative integers, sets1–20, sticker counts<=12; blank NaN invalid clears cards, category zero valid with cards. No actual recipes, dietary guidance or food prep. Read invalid vs zero summary and actual card existence, maintain input order in compatible markup. See [edge-state fixture](../tests/fixtures/edge-state.json).

# Island Index: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Sort by count and search snow; only Snowy Harbor remains.

Expected result: `#summary` contains `1 ISLANDS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/island-index.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=island-index node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native select and text field. Summary counts visible records, not collection cards. Sort only affects presentation.

A reliable reproduction uses this sequence: Sort by count: Orange Orchard first with 5. Search snow: Snowy Harbor only; search nonsense yields zero; clear text and switch alphabetical to restore ordered all four.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No navigation, editing or export.

### Additional state-specific diagnosis

Search lowercases but no trimming; matches invented title only, not collection count. Sort by locale title or descending numeric count; zero matches valid filter, source unchanged. No actual geography/navigation. Read first card and total to distinguish reorder and filtering; trigger search input and sort change. See [edge-state fixture](../tests/fixtures/edge-state.json).

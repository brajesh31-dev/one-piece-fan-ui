# Galley Tickets: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Insert a priority Fruit ticket and serve the front, leaving one waiting.

Expected result: `#summary` contains `1 WAITING`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/galley-tickets.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=galley-tickets node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native controls; priority affects insertion only, not existing tickets. Duplicate dishes represent distinct numbered tickets.

A reliable reproduction uses this sequence: Add default ticket, select Fruit and First, add: Fruit appears front. Serve then Undo restores Fruit. Empty queue disables Serve; no history disables Undo.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No order submission, payment or export.

### Additional state-specific diagnosis

Add monotonic fictional ticket IDs, normal append, front prepend (later front ahead of earlier). Complete shifts queue front into completion history; Undo prepends latest completed only, never undoes Add. IDs not reused, duplicates allowed. No real order or service. Native select/front checkbox and controls; disabled Serve/Undo reflect queue/history separately. Read numbered order, not just count. See [edge-state fixture](../tests/fixtures/edge-state.json).

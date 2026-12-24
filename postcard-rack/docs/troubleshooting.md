# Postcard Rack: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Save Blue Harbor and turn on Harbor plus favorites-only filtering.

Expected result: `#summary` contains `1 POSTCARDS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/postcard-rack.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=postcard-rack node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named Save/Unsave buttons indicate state via aria-pressed. If filtering removes focused button, Tab to another meaningful control. Zero postcards is intentional, not an error or loss.

A reliable reproduction uses this sequence: Save Blue Harbor, select Harbor and favorites-only. Count one; Unsave Blue Harbor yields zero. Clear favorites-only: two Harbor cards return. Select All: all four return.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export; favorites are session-local.

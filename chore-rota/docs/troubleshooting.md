# Chore Rota: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Place the first fictional chore and a different sample member in a separate time slot.

Expected result: `#summary` contains `2/3 SLOTS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/chore-rota.webp` exists in the illustrated source checkout; the verified GitHub exact JS/CSS and vetted type-only v0.2.0 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=chore-rota node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native selectors; visible conflict and count; dynamic Clear names by slot. No calendar integration or scheduling external tasks.

A reliable reproduction uses this sequence: Assign initial slot, select Midday without changing member: conflict. Select a different sample member, Add, now 2/3 slots. Clear Morning: frees slot and original member.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export, notification or personnel records.

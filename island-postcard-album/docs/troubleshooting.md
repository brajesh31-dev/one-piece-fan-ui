# Island Postcard Album: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Move Lantern Festival to the first folio and switch to strip layout; all five postcard identities remain unique.

Expected result: `#summary` contains `5/5 UNIQUE · STRIP`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/island-postcard-album.webp` exists in the illustrated source checkout; historical v0.1.0 neutral decoration used its own staged asset paths. This chapter is held source-only for new strict v0.2.0: exact CSS references fixed original WebP sprite. Historical v0.1.0 artifacts and source gallery remain intact; no new coordinate/public npm submission.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=island-postcard-album node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Five named buttons use aria-pressed and restore focus after redraw; position is zero-based in select but displayed as numbered folio. Undo disabled when history empty. Restore enabled only when bookmarks exist; selection and bookmark store themselves are not undone.

A reliable reproduction uses this sequence: Select Lantern Festival, Move to zero-based position 0; first print becomes Lantern Festival. Save caption Golden lanterns, bookmark Festival journal. Switch to strip, bookmark Strip copy, restore Festival journal (grid), undo restores strip. Blank caption or bookmark must not change model.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No export or persistence; reload resets album, bookmarks and history.

### Additional state-specific diagnosis

Draw writes stored caption and position back into controls, so typing without Save is discarded upon selection/layout/bookmark/move/undo redraw. Captions indexed by immutable postcard ID not position. Bookmark map is independent of undo history; same trimmed name overwrites snapshot, restore snapshots current model before applying copy. Selection and bookmark store are not undone. Same-position Move no-op; other accepted edits can snapshot even unchanged. Fixed CSS illustration sprite held source-only. No actual travel or persistence. Selection restores focus and aria-pressed; commit caption explicitly before another redraw. Read stored state after actual commit, not the draft input. See [edge-state fixture](../tests/fixtures/edge-state.json).

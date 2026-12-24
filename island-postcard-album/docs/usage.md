# Island Postcard Album: usage

Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits.

## Quick walkthrough

Move Lantern Festival to the first folio and switch to strip layout; all five postcard identities remain unique.

1. Activate `[aria-label="Select Lantern Festival"]`.
2. Set `#position` to `0`.
3. Activate `#move`.
4. Set `#layout` to `strip`.

The sample should display **5/5 UNIQUE · STRIP** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Lantern Festival, Move to zero-based position 0; first print becomes Lantern Festival. Save caption Golden lanterns, bookmark Festival journal. Switch to strip, bookmark Strip copy, restore Festival journal (grid), undo restores strip. Blank caption or bookmark must not change model.

Model: Five immutable postcard IDs, order is a permutation, caption array indexed by ID, layout grid/strip. Selection changes active control values but not album state. Move, accepted caption, layout and restore save deep copies in history. Bookmark map stores copies by trimmed name and same-name save overwrites.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5/5 UNIQUE · STRIP`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or persistence; reload resets album, bookmarks and history.

# Pantry Shelf: usage

Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only.

## Quick walkthrough

Add the initial Tea label of two units, then reject its duplicate.

1. Activate `#add`.
2. Activate `#add`.

The sample should display **2 LABELLED ITEMS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add Tea (2), duplicate reject. Add a new label to Lower, remove Tea; only new label count remains. Blank name, zero or fraction count rejected.

Model: Array of name/shelf/count, trimmed nonempty case-insensitive names unique regardless shelf, integer count 1–50. Total sums counts, removal entire label.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 LABELLED ITEMS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or warehouse/food logistics.

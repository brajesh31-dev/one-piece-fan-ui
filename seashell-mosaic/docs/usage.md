# Seashell Mosaic: usage

Create a 4×4 original shell mosaic with optional mirror pairing and undo.

## Quick walkthrough

Place one cream tile with mirror enabled; its paired tile fills.

1. Activate `[aria-label="Tile 1 empty"]`.

The sample should display **2/16 TILES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

With mirror checked click Tile 1 empty: two filled cream tiles (1 and 4). Undo empties both. Disable mirror, choose another token and fill one; Undo one change.

Model: 16-entry numeric array, zero empty. Each tile activation snapshots previous array; optional mirror maps horizontal counterpart within same four-wide row. Undo restores popped snapshot.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2/16 TILES`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export, persistence or physical mosaic fabrication.

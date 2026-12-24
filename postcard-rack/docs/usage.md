# Postcard Rack: usage

Filter an imaginary rack of collected postcards by scene and saved favorites.

## Quick walkthrough

Save Blue Harbor and turn on Harbor plus favorites-only filtering.

1. Activate `#rack button:first-of-type`.
2. Set `#scene` to `Harbor`.
3. Activate `#favorites`.

The sample should display **1 POSTCARDS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Save Blue Harbor, select Harbor and favorites-only. Count one; Unsave Blue Harbor yields zero. Clear favorites-only: two Harbor cards return. Select All: all four return.

Model: Four immutable cards: Blue Harbor, Orange Garden, Snow Lantern, Sail Market with scene labels. Separate Set stores favorites; scene and favorites-only conjunctively filter rendered rows.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 POSTCARDS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export; favorites are session-local.

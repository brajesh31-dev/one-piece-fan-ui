# Deck Bunting: usage

Design decorative pennants for a fictional celebration, adjusting count and alternating colors.

## Quick walkthrough

Preview nine pennants and set the alternating first color.

1. Set `#count` to `9`.
2. Set `#first` to `#ffcc00`.

The sample should display **9 PENNANTS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set count 9; nine polygons. Set first #ffcc00; polygon one fill reflects color. Change second to inspect alternation.

Model: SVG string path and N polygons recalculated from count, alternating two native color values. Positions vary by sine curve; visual only.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `9 PENNANTS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or physical construction.

# Souvenir Islands: usage

Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map.

## Quick walkthrough

Toggle the Meadow collectible on the decorative fictional chart.

1. Activate `#islands button:first-of-type`.

The sample should display **1/4 COLLECTED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Meadow: 1/4, first ellipse gold #dca53e. Select more, toggle Meadow off, Clear: 0/4.

Model: Four fixed fictional coordinate triples and a selected Set of indices. SVG ellipse color switches between cream/gold; buttons use aria-pressed. Clear empties set.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/4 COLLECTED`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No real map, route, navigation or export.

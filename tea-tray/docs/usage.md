# Tea Tray: usage

Arrange up to six fictional tea cups on an illustrated tray and clear individual positions.

## Quick walkthrough

Place the selected color in the currently empty second position.

1. Activate `[aria-label="Tray slot 2 empty"]`.

The sample should display **3/6 CUPS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Activate slot 2 (default blue), count 3/6. Select Empty and activate slot 1, count 2/6. Clear all gives 0/6.

Model: Six slots start blue, empty, empty, red, empty, empty. Applying selected cup color replaces targeted slot; empty choice clears one. Clear all empties every slot.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `3/6 CUPS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or actual beverage order.

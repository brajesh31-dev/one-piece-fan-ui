# Galley Menu: usage

Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice.

## Quick walkthrough

Select Citrus plate and Tea tray; count the two fictional cards.

1. Activate `#menu button:nth-child(1)`.
2. Activate `#menu button:nth-child(2)`.

The sample should display **2 MENU CARDS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Citrus plate, Tea tray; export array in that order. Toggle Citrus off, count one. Clear count zero and disabled export.

Model: Five fixed fictional dish names, Set tracks selected in insertion order. Toggle and Clear update count; export requires at least one.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 MENU CARDS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

galley-menu.json array of selected strings, no nutrition data.

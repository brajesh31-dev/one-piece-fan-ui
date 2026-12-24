# Scrapbook Packing: usage

Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook.

## Quick walkthrough

Check a stationery item and use Pack all to select all five.

1. Activate `#list input:nth-of-type(1)`.
2. Activate `#pack`.

The sample should display **5/5 PACKED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Check Ribbon: 1/5. Pack all: 5/5. Uncheck one then Clear: 0/5.

Model: Five fixed named checkbox labels for stationery; DOM checked flags form model, meter and summary count chosen items. Pack all and Clear are explicit.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `5/5 PACKED`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or persistence.

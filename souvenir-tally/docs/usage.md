# Souvenir Tally: usage

Record quantities in fictional market souvenir categories, with adjustable counts and an overall total.

## Quick walkthrough

Add a cloth pennant to the initial three fictional souvenirs.

1. Set `#item` to `Cloth pennant`.
2. Activate `#add`.

The sample should display **4 SOUVENIRS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Choose Cloth pennant: Remove disabled. Add once, total 4; remove back to total 3 and disabled. Selecting Paper charm changes target without changing count.

Model: Three fictional counts start Paper charm 2, Shell card 1, Cloth pennant 0. Select changes which category Add/Remove operate on; total is sum. Remove disabled for zero selected count.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `4 SOUVENIRS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No purchase, currency or persistence.

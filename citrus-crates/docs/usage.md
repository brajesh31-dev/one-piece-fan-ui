# Citrus Crates: usage

Adjust imaginary crate capacities and count filled crates and spare slots.

## Quick walkthrough

Divide twelve paper tokens into imaginary six-slot crates.

1. Set `#tokens` to `12`.

The sample should display **2 CRATES · 0 FREE SLOTS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial 17/6 gives 3 crates, 1 free. Change tokens to 12: 2 and 0. Capacity zero or blank tokens: INVALID and empty cards. Zero valid tokens yields zero crates.

Model: Tokens integer 0–120, capacity integer 1–12. Count ceil(tokens/capacity); free slots count×capacity−tokens. Bars use percentage of each crate.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 CRATES · 0 FREE SLOTS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export, physical storage or capacity recommendation.

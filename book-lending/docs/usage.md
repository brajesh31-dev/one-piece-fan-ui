# Book Lending: usage

Lend fictional library titles to imaginary crew members, mark returns, and report available copies.

## Quick walkthrough

Lend Island poems once; attempting the same title again leaves counts unchanged.

1. Activate `#lend`.
2. Activate `#lend`.

The sample should display **2 AVAILABLE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Lend Island poems, repeat (2 available). Return Island poems: 3 available. Lend another title and inspect displayed borrower.

Model: Fixed map of three fictional book names to null/borrower. Lend rejects already borrowed title. Return resets to null.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 AVAILABLE`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or personal data storage.

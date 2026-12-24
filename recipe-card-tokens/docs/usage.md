# Recipe Card Tokens: usage

Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance.

## Quick walkthrough

Scale the decorative recipe-card sticker set to three.

1. Set `#sets` to `3`.

The sample should display **15 STICKERS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial 10 stickers; sets 3 => 15. Enter 0 sets then INVALID; restore 2 and set zero stickers per category (valid, zero total).

Model: Three numeric fields: sets integer 1–20; citrus and tea stickers per set integer 0–12. Multiply each by sets and sum; invalid values clear preview.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `15 STICKERS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export, recipe or dietary guidance.

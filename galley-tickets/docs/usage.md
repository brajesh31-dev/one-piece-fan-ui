# Galley Tickets: usage

Manage sample galley order tickets, with priority insertion, first ticket completion and undo.

## Quick walkthrough

Insert a priority Fruit ticket and serve the front, leaving one waiting.

1. Activate `#add`.
2. Set `#dish` to `Fruit`.
3. Activate `#first`.
4. Activate `#add`.
5. Activate `#serve`.

The sample should display **1 WAITING** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add default ticket, select Fruit and First, add: Fruit appears front. Serve then Undo restores Fruit. Empty queue disables Serve; no history disables Undo.

Model: Queue of id/name objects, monotonically increasing ID. Add pushes or unshifts depending priority checkbox. Serve shifts front into history, Undo unshifts last served.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 WAITING`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No order submission, payment or export.

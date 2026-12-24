# Photo Journal: usage

Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive.

## Quick walkthrough

Save the initial sample Market postcards caption and filter to garden; the entry remains saved.

1. Activate `#add`.
2. Set `#search` to `garden`.

The sample should display **0/1 ENTRIES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Save Market postcards then search garden gives 0/1. Export still contains original entry; clear search then Remove. Blank caption rejected.

Model: Array of date/caption/category. Add requires nonempty date and trimmed caption; successful Add clears input. Search lowercased substring only changes visible rows. Remove selected entry.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `0/1 ENTRIES`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

photo-journal.json array {date,caption,cat}, avoid personal information.

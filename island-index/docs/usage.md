# Island Index: usage

Sort fictional postcard groups by island name or collection size, with a live search.

## Quick walkthrough

Sort by count and search snow; only Snowy Harbor remains.

1. Set `#sort` to `count`.
2. Set `#search` to `snow`.

The sample should display **1 ISLANDS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Sort by count: Orange Orchard first with 5. Search snow: Snowy Harbor only; search nonsense yields zero; clear text and switch alphabetical to restore ordered all four.

Model: Fixed name/count tuples; search lowercases and matches substring, then sorts alphabetically or descending count. No trimming is implemented.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 ISLANDS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No navigation, editing or export.

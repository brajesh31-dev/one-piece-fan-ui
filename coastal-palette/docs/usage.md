# Coastal Palette: usage

Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and copy a local hex list.

## Quick walkthrough

Replace the first swatch then swap it with the second.

1. Set `#color` to `#008877`.
2. Activate `#set`.
3. Activate `#swap`.

The sample should display **#b44b3b · #008877 · #dca53e · #fff8e4** at `#hex`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set first to #008877 then Swap: #b44b3b · #008877 · #dca53e · #fff8e4. Choose final slot: Swap disabled. Switch back; selecting alone preserves strings.

Model: Four ordered hex strings. Set replaces selected slot with chosen native color; Swap exchanges that index with next; final slot disables Swap.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `#b44b3b · #008877 · #dca53e · #fff8e4`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No download or external clipboard call.

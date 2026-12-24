# Shell Catalog: usage

Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog.

## Quick walkthrough

Add the fictional Spiral specimen twice; the duplicate is rejected.

1. Activate `#add`.
2. Activate `#add`.

The sample should display **1 SHELLS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Add Spiral twice: one shell. Try SPIRAL or blank: rejection. Add different name, remove first, export only remaining rows.

Model: Array of name/color pairs; trims names, rejects blank or case-insensitive existing names; removing rows by captured index regenerates remaining handlers.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 SHELLS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

shell-catalog.json array of {name,color}; no specimen or location data.

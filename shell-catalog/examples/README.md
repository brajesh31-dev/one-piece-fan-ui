# Shell Catalog: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `shell-catalog/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add the fictional Spiral specimen twice; the duplicate is rejected.

Expected: `1 SHELLS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add Spiral twice: one shell. Try SPIRAL or blank: rejection. Add different name, remove first, export only remaining rows.

Named Remove button recreated on render, check focus after removal. Export disabled on empty; color shown as hex value.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. shell-catalog.json array of {name,color}; no specimen or location data.

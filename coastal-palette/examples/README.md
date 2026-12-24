# Coastal Palette: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `coastal-palette/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Replace the first swatch then swap it with the second.

Expected: `#b44b3b · #008877 · #dca53e · #fff8e4` at `#hex`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set first to #008877 then Swap: #b44b3b · #008877 · #dca53e · #fff8e4. Choose final slot: Swap disabled. Switch back; selecting alone preserves strings.

Native select/color controls; visible hex strings express colors beyond swatch. No actual copy button despite hex readout; manual text selection only.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No download or external clipboard call.

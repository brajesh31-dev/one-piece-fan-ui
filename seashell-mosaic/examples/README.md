# Seashell Mosaic: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `seashell-mosaic/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Place one cream tile with mirror enabled; its paired tile fills.

Expected: `2/16 TILES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

With mirror checked click Tile 1 empty: two filled cream tiles (1 and 4). Undo empties both. Disable mirror, choose another token and fill one; Undo one change.

Generated button names include position/token, focus restored after activation. Undo disabled when empty history. Mirror only affects future placements.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export, persistence or physical mosaic fabrication.

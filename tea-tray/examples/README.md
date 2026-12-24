# Tea Tray: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `tea-tray/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Place the selected color in the currently empty second position.

Expected: `3/6 CUPS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Activate slot 2 (default blue), count 3/6. Select Empty and activate slot 1, count 2/6. Clear all gives 0/6.

Generated buttons labeled by position and color, focus restored after redraw. Select cup does not mutate tray until slot activation.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or actual beverage order.

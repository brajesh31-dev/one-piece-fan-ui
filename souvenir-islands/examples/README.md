# Souvenir Islands: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `souvenir-islands/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Toggle the Meadow collectible on the decorative fictional chart.

Expected: `1/4 COLLECTED` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Meadow: 1/4, first ellipse gold #dca53e. Select more, toggle Meadow off, Clear: 0/4.

Buttons named Meadow/Orchard/Lantern/Snow; pressed state and count convey selection separately from color. Focus restored after toggle.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real map, route, navigation or export.

# Pantry Shelf: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `pantry-shelf/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Add the initial Tea label of two units, then reject its duplicate.

Expected: `2 LABELLED ITEMS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add Tea (2), duplicate reject. Add a new label to Lower, remove Tea; only new label count remains. Blank name, zero or fraction count rejected.

Native number and select; shelf columns display labels and explicit Remove buttons. Count reflects units not number of rows.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or warehouse/food logistics.

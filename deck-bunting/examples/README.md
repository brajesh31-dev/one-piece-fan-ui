# Deck Bunting: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `deck-bunting/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Preview nine pennants and set the alternating first color.

Expected: `9 PENNANTS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set count 9; nine polygons. Set first #ffcc00; polygon one fill reflects color. Change second to inspect alternation.

Native inputs; visible summary count independent of decoration. Browser numeric constraints should be respected; no explicit validation beyond supplied input bounds.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or physical construction.

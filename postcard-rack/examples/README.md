# Postcard Rack: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `postcard-rack/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Save Blue Harbor and turn on Harbor plus favorites-only filtering.

Expected: `1 POSTCARDS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Save Blue Harbor, select Harbor and favorites-only. Count one; Unsave Blue Harbor yields zero. Clear favorites-only: two Harbor cards return. Select All: all four return.

Named Save/Unsave buttons indicate state via aria-pressed. If filtering removes focused button, Tab to another meaningful control. Zero postcards is intentional, not an error or loss.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export; favorites are session-local.

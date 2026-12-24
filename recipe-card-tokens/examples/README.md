# Recipe Card Tokens: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `recipe-card-tokens/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Scale the decorative recipe-card sticker set to three.

Expected: `15 STICKERS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial 10 stickers; sets 3 => 15. Enter 0 sets then INVALID; restore 2 and set zero stickers per category (valid, zero total).

Native numeric controls, output visible; invalid and zero distinct. Decorative paper tokens, not recipe scaling for consumption.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export, recipe or dietary guidance.

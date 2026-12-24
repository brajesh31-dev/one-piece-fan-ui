# Citrus Crates: embedding

After cloning the collection, serve its root over local HTTP and open `citrus-crates/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="citrus-crates/index.html" title="Citrus Crates interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./citrus-crates --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-citrus-crates-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/one-piece-citrus-crates@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Tokens integer 0–120, capacity integer 1–12. Count ceil(tokens/capacity); free slots count×capacity−tokens. Bars use percentage of each crate.

Serve the repository via loopback HTTP; open `citrus-crates/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 CRATES · 0 FREE SLOTS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-citrus-crates`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No export, physical storage or capacity recommendation.

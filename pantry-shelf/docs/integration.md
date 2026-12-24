# Pantry Shelf: embedding

After cloning the collection, serve its root over local HTTP and open `pantry-shelf/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="pantry-shelf/index.html" title="Pantry Shelf interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./pantry-shelf --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-pantry-shelf-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/one-piece-pantry-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Array of name/shelf/count, trimmed nonempty case-insensitive names unique regardless shelf, integer count 1–50. Total sums counts, removal entire label.

Serve the repository via loopback HTTP; open `pantry-shelf/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 LABELLED ITEMS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-pantry-shelf`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No export or warehouse/food logistics.

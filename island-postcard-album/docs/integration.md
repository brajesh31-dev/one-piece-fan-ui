# Island Postcard Album: embedding

After cloning the collection, serve its root over local HTTP and open `island-postcard-album/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="island-postcard-album/index.html" title="Island Postcard Album interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./island-postcard-album --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-island-postcard-album-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/one-piece-island-postcard-album@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Five immutable postcard IDs, order is a permutation, caption array indexed by ID, layout grid/strip. Selection changes active control values but not album state. Move, accepted caption, layout and restore save deep copies in history. Bookmark map stores copies by trimmed name and same-name save overwrites.

Serve the repository via loopback HTTP; open `island-postcard-album/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `5/5 UNIQUE · STRIP`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-island-postcard-album`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No export or persistence; reload resets album, bookmarks and history.

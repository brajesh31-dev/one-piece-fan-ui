# Songbook Playlist: embedding

After cloning the collection, serve its root over local HTTP and open `songbook-playlist/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="songbook-playlist/index.html" title="Songbook Playlist interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./songbook-playlist --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-songbook-playlist-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/one-piece-songbook-playlist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Array of four fictional titles; move removes selected title then inserts at selected position. Selection alone doesn't mutate sequence.

Serve the repository via loopback HTTP; open `songbook-playlist/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `4 SONGS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-songbook-playlist`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. songbook.json array of title strings.

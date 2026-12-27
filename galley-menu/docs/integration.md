# Galley Menu: embedding

After cloning the collection, serve its root over local HTTP and open `galley-menu/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="galley-menu/index.html" title="Galley Menu interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./galley-menu --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-galley-menu-0.1.0.tgz
```

For the historical v0.1.0 GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/one-piece-galley-menu@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Five fixed fictional dish names, Set tracks selected in insertion order. Toggle and Clear update count; export requires at least one.

Serve the repository via loopback HTTP; open `galley-menu/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 MENU CARDS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-galley-menu`. Keep illustrations in the same asset paths in authorized source; historical neutral edition remains distinct. galley-menu.json array of selected strings, no nutrition data.

## New strict distribution and native host boundary

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

Named pressed buttons recreated, focus may be lost; selection count/disabled export distinct outputs.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/one-piece-galley-menu@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced integration and edge-state checks](advanced-integration.md) document additional native transitions. The new strict archive omits HTML and example iframe.

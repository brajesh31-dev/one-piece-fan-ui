# Wax Seal: embedding

After cloning the collection, serve its root over local HTTP and open `wax-seal/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="wax-seal/index.html" title="Wax Seal interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./wax-seal --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-wax-seal-0.1.0.tgz
```

For the historical v0.1.0 GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/one-piece-wax-seal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Native shape/color/monogram fields redraw local SVG with circle or rounded rectangle; monogram set through textContent.

Serve the repository via loopback HTTP; open `wax-seal/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `SQUARE SEAL`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-wax-seal`. Keep illustrations in the same asset paths in authorized source; historical neutral edition remains distinct. No export, official emblem, or actual document seal.

## New strict distribution and native host boundary

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

Use actual monogram text and shape count; summary shape only. Native color well gives color selection independently.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/one-piece-wax-seal@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced integration and edge-state checks](advanced-integration.md) document additional native transitions. The new strict archive omits HTML and example iframe.

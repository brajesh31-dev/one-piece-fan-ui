# Souvenir Tally: embedding

After cloning the collection, serve its root over local HTTP and open `souvenir-tally/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="souvenir-tally/index.html" title="Souvenir Tally interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./souvenir-tally --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-souvenir-tally-0.1.0.tgz
```

For the historical v0.1.0 GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/one-piece-souvenir-tally@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Three fictional counts start Paper charm 2, Shell card 1, Cloth pennant 0. Select changes which category Add/Remove operate on; total is sum. Remove disabled for zero selected count.

Serve the repository via loopback HTTP; open `souvenir-tally/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `4 SOUVENIRS`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-souvenir-tally`. Keep illustrations in the same asset paths in authorized source; historical neutral edition remains distinct. No purchase, currency or persistence.

## New strict distribution and native host boundary

Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

Use native selection event before testing disabled Remove; never call disabled handler directly. Global total differs from selected quantity.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/one-piece-souvenir-tally@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced integration and edge-state checks](advanced-integration.md) document additional native transitions. The new strict archive omits HTML and example iframe.

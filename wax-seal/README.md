# Wax Seal

Design an original decorative wax seal with a short monogram, shape and color; no official symbol.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional sea voyage only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-one-piece-wax-seal-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and [authentication](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/one-piece-wax-seal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical v0.1.0 neutral-decoration archives are distinct from source. Proposed strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, new actual publication unverified and public npm deferred.

## Component model and actual behavior

Native shape/color/monogram fields redraw local SVG with circle or rounded rectangle; monogram set through textContent.

### Worked walkthrough

Switch to Square: rect exists, circle absent; edit ABC: text node is ABC. Change color, inspect fill; return Circle to restore geometry.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `SQUARE SEAL` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native color picker and select plus labeled text input. Shape summary is textual; monogram no real authentication or wax fabrication.

No export, official emblem, or actual document seal. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

## New strict v0.2.0 coordinate

Only after actual publication, registry visibility and authorized authentication are verified:

```sh
npm install @brajesh31-dev/one-piece-wax-seal@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced native integration](docs/advanced-integration.md) and [independent edge-state fixture](tests/fixtures/edge-state.json) add source-specific observations without changing the original examples/tests.

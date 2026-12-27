# Galley Menu

Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional sea voyage only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-one-piece-galley-menu-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and [authentication](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/one-piece-galley-menu@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical v0.1.0 neutral-decoration archives are distinct from source. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred.

## Component model and actual behavior

Five fixed fictional dish names, Set tracks selected in insertion order. Toggle and Clear update count; export requires at least one.

### Worked walkthrough

Select Citrus plate, Tea tray; export array in that order. Toggle Citrus off, count one. Clear count zero and disabled export.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `2 MENU CARDS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named native buttons with aria-pressed; redraw does not explicitly preserve focus. Use Tab to navigate and inspect pressed state. This is not a food service.

galley-menu.json array of selected strings, no nutrition data. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

## New strict v0.2.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/one-piece-galley-menu@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced native integration](docs/advanced-integration.md) and [independent edge-state fixture](tests/fixtures/edge-state.json) add source-specific observations without changing the original examples/tests.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/download/galley-menu-v0.2.0/brajesh31-dev-one-piece-galley-menu-0.2.0.tgz). Verify SHA-256 using the [distribution inventory](../docs/STAGING-GITHUB.md); then install the downloaded archive with scripts disabled. GitHub Packages registry authentication is separate from the public release-file route. Historical v0.1.0 is unchanged and public npm remains deferred.

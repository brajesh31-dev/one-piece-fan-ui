# Deck Bunting

Design decorative pennants for a fictional celebration, adjusting count and alternating colors.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional sea voyage only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-one-piece-deck-bunting-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The proposed v0.2.0 code-only GitHub Packages installation command, **only after individual eligibility, exact artifact publication** and [authentication](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/one-piece-deck-bunting@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately proposed v0.2.0 code-only artifact, subject to individual audit and exact verification, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The component package subpaths are planned as script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./deck-bunting`, `./deck-bunting/style.css`, `./deck-bunting/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. No public npm submission or new publication is claimed.

## Component model and actual behavior

SVG string path and N polygons recalculated from count, alternating two native color values. Positions vary by sine curve; visual only.

### Worked walkthrough

Set count 9; nine polygons. Set first #ffcc00; polygon one fill reflects color. Change second to inspect alternation.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `9 PENNANTS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native inputs; visible summary count independent of decoration. Browser numeric constraints should be respected; no explicit validation beyond supplied input bounds.

No export or physical construction. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

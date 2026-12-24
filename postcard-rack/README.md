# Postcard Rack

Filter an imaginary rack of collected postcards by scene and saved favorites.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional sea voyage only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-one-piece-postcard-rack-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/one-piece-postcard-rack@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Four immutable cards: Blue Harbor, Orange Garden, Snow Lantern, Sail Market with scene labels. Separate Set stores favorites; scene and favorites-only conjunctively filter rendered rows.

### Worked walkthrough

Save Blue Harbor, select Harbor and favorites-only. Count one; Unsave Blue Harbor yields zero. Clear favorites-only: two Harbor cards return. Select All: all four return.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 POSTCARDS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named Save/Unsave buttons indicate state via aria-pressed. If filtering removes focused button, Tab to another meaningful control. Zero postcards is intentional, not an error or loss.

No export; favorites are session-local. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

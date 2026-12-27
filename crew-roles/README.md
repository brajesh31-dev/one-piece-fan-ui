# Crew Roles

Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional sea voyage only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-one-piece-crew-roles-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The verified v0.2.0 code-only GitHub Packages installation command with [authentication](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/one-piece-crew-roles@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The individually verified GitHub v0.2.0 code-only artifact preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The verified component package subpaths are as script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./crew-roles`, `./crew-roles/style.css`, `./crew-roles/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. No public npm submission; the GitHub package and named preview release are verified.

## Component model and actual behavior

Object maps member to role; no role shared by different members. Assign existing member to free role replaces their association. Remove deletes member key.

### Worked walkthrough

Assign initially selected member then select a different sample member using same role: count remains one, conflict status. Choose Songbook keeper and assign, count two. Remove a different sample member to free role.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `2 ASSIGNED` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named selects/buttons, conflict preserved. Dynamic rows recreate removal controls; check Tab after removal. Fictional creative roles only.

No external crew or personnel records. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/download/crew-roles-v0.2.0/brajesh31-dev-one-piece-crew-roles-0.2.0.tgz). Verify SHA-256 using the [distribution inventory](../docs/STAGING-GITHUB.md); then install the downloaded archive with scripts disabled. GitHub Packages registry authentication is separate from the public release-file route. Historical v0.1.0 is unchanged and public npm remains deferred.

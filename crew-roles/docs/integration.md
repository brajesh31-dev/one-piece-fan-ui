# Crew Roles: embedding

After cloning the collection, serve its root over local HTTP and open `crew-roles/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="crew-roles/index.html" title="Crew Roles interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./crew-roles --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-crew-roles-0.1.0.tgz
```

For the separately proposed v0.2.0 original JS/CSS + vetted existing type declarations edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Only after individual eligibility and the exact approved artifact is verified published, authenticate and run:

```sh
npm install @brajesh31-dev/one-piece-crew-roles@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and assets; preserve its relative paths. The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately proposed v0.2.0 code-only artifact, subject to individual audit and exact verification, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The component package subpaths are planned as script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./crew-roles`, `./crew-roles/style.css`, `./crew-roles/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. No public npm submission or new publication is claimed. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Object maps member to role; no role shared by different members. Assign existing member to free role replaces their association. Remove deletes member key.

Serve the repository via loopback HTTP; open `crew-roles/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 ASSIGNED`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated source preserves the full standalone layout. For the proposed v0.2.0 artifact, resolve the original browser script and stylesheet via package subpaths and serve alongside your same-origin host markup. Existing examples/fixtures remain source documentation. Vetted existing type-only declarations describe selectors through `./types` (umbrella `./crew-roles/types`), not a runtime class or mount helper. No external crew or personnel records.

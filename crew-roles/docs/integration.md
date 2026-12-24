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

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/one-piece-crew-roles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Object maps member to role; no role shared by different members. Assign existing member to free role replaces their association. Remove deletes member key.

Serve the repository via loopback HTTP; open `crew-roles/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 ASSIGNED`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/one-piece-crew-roles`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No external crew or personnel records.

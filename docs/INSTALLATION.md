# Installation

## Illustrated source

Clone the public repository and start a local static HTTP server from its root:

```sh
git clone https://github.com/brajesh31-dev/one-piece-fan-ui.git
cd one-piece-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`. The default gallery searches and previews independent panels. A component HTML file may also be opened directly; local fixture examples require HTTP. No build step or authentication is required.

For local archives, from the repository root:

```sh
npm pack ./island-postcard-album --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-island-postcard-album-0.1.0.tgz --ignore-scripts
```

For the umbrella illustrated package replace `./island-postcard-album` with `.` and use the corresponding archive filename.

## Historical verified v0.1.0 (neutral HTML/SVG edition)

For historical v0.1.0 verified version only, configure npm authentication with a GitHub classic PAT with the minimum `read:packages` permission to your local environment. Do not enter the token in project source or share it. In your user-level npm configuration use an environment-variable reference, not a literal token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set NODE_AUTH_TOKEN privately by your normal secret-management approach and run:

```sh
npm install @brajesh31-dev/one-piece-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/one-piece-island-postcard-album@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical v0.1.0 component commands remain in their existing guides. Its installed HTML, CSS and JS remain together; the registry edition used neutral decorative SVG art. These old names/versions are not verified strict GitHub v0.2.0. Browse Pages for original illustrated source.

[Official authentication details](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).

## Using a local archive in a separate project

To consume the illustrated source package without a registry, create a separate empty working directory and install the actual archive you prepared with explicit offline flags. Keep your own package.json separate from the source repository. The installed component contains index.html, sibling stylesheet/script, assets, manifest, documentation, examples and contracts. Its JavaScript expects that component's markup; it is not a framework import API. Serve the containing directory over local HTTP when running the example's local JSON fixture.

You can also install the umbrella archive, which includes each named component folder and gallery. Its gallery links expect those folder names. Do not move only a single script or copy one HTML file without relative dependencies.

## Verify and troubleshoot

- Direct standalone HTML should load native runtime and art from relative paths; examples and gallery preview are best tested through HTTP.
- An output of Expected but no matching model indicates a fixture or source mismatch; compare actual selector value and native event events.
- Missing image indicates path or package allowlist issue. Inspect installed paths and the appropriate edition; historical neutral packages intentionally substituted SVG; strict v0.2.0 excludes all art/HTML.
- An npm authentication or version mismatch for GitHub registry does not invalidate offline archives. Verify publication first, then use correct scoped registry authentication.
- Never request another developer's PAT in an issue report or paste literal tokens in project files. Use authorized local secret storage and the documented registry host.

See [package editions](PACKAGES.md), [theme customization](THEME_CUSTOMIZATION.md), [worked tutorials](TUTORIAL_POSTCARDS.md) and [FAQ](FAQ.md).

## Local example walk-through: from checkout to one component

The shortest working development setup is the original checkout and an HTTP server bound to loopback. After cloning, launch the server from repository root. Navigate to the Island Postcard Album standalone URL and choose Lantern Festival, position zero and Move; folio order updates. Visit its example page, wait for Ready and activate Run sample, which tests a separate clean instance in an iframe. Reload if you repeat it. The gallery preview and example each load independent page state.

If extracting a standalone archive, inspect its installed index.html and retain all relative siblings. For example, the Island Postcard Album's script looks up gallery, album, position and status in the companion markup; loading that script into arbitrary unrelated HTML does not expose an exported JavaScript constructor. To embed in a host project without modifying markup, keep the component folder together and use the local iframe pattern in its integration guide.

If importing the umbrella collection, serve its root and retain all component folders. The gallery's chapter records are relative to that root. If running a JSON-backed example off file URLs fails to load its fixture, use HTTP; the underlying standalone HTML remains independent of the JSON fixture.

## Distinguish development and runtime dependencies

Production panels require no npm runtime dependency and install offline from local archives. Browser automation is optional development tooling under tools/test-runtime; its separate locked dependency must be installed from its verified source and managed browser downloaded when available. It is not included as a runtime requirement for gallery visitors. Follow [testing](TESTING.md) for checks and exact limitations if the installer is unavailable.

The code-only GitHub Packages version is not a prerequisite to use the illustrated source. If registry publication or visibility is pending, use the local archive route; do not attempt a different registry host or bypass package authentication.

## Verified strict GitHub v0.2.0 consumer

The verified strict GitHub package provides 24 eligible original JS/CSS and vetted existing type-only selector/fixture declarations plus umbrella, not runnable HTML or artwork. Island Postcard Album held entirely due fixed CSS WebP atlas, its historical public v0.1.0 and original source remain intact. Verified example @brajesh31-dev/one-piece-postcard-rack@0.2.0 and umbrella @brajesh31-dev/one-piece-fan-ui@0.2.0 are publicly available through GitHub Packages. Once actual verified archive exists, install in clean offline consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Individual source-derived slug.js/css and umbrella slug/slug.js/css plus old type-only declarations; inspect actual manifest export paths. The IIFE expects compatible native document before load; for Postcard Rack supply #scene, #favorites, #rack and #summary and semantic controls/labels based on [source page](../postcard-rack/index.html) and [source runtime](../postcard-rack/postcard-rack.js). Existing types describe selectors/fixture data, not callable module exports. Isolate each document; independently cleared art and neutral synthetic values only. Crew Roles, Chore Rota and Book Lending host names must not be source character defaults. Songbook Playlist is text-only, never audio.

Strict browser evidence requires actual installed JS/CSS HTTP paths and response bytes; independently authorized source HTML/art fixture outside package, no source fallback. Historical HTML/neutral artwork gate not strict proof. Public npm staging deferred; new GitHub package versions verified. See [Package editions](PACKAGES.md) and [Release](RELEASE.md).

## Verified GitHub Packages umbrella

With appropriate registry authentication:

    npm install @brajesh31-dev/one-piece-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts

See [the verified inventory](STAGING-INVENTORY.md).

## Verified public release-file download

[Umbrella v0.2.0 archive](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/download/v0.2.0/brajesh31-dev-one-piece-fan-ui-0.2.0.tgz) · [Coastal Palette v0.2.0 archive](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/download/coastal-palette-v0.2.0/brajesh31-dev-one-piece-coastal-palette-0.2.0.tgz). Both actual signed-out downloads matched recorded SHA-256 and installed successfully in independent clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; public release archives are a separate route. Use exact versioned release links rather than Latest for preview releases. Public npm staging remains deferred.

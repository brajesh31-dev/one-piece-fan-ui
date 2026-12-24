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

## GitHub Packages (code-only edition)

Only when the release and package version are visible in GitHub, configure npm authentication with a GitHub classic PAT with the minimum `read:packages` permission to your local environment. Do not enter the token in project source or share it. In your user-level npm configuration use an environment-variable reference, not a literal token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set NODE_AUTH_TOKEN privately by your normal secret-management approach and run:

```sh
npm install @brajesh31-dev/one-piece-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/one-piece-island-postcard-album@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Every component has its exact command in the catalog and its README. Use the installed HTML, CSS and JS together; this is static software, not a framework module with an import API. The registry package contains neutral decorative art; browse Pages for the unofficial illustrated version.

[Official authentication details](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).

## Using a local archive in a separate project

To consume the illustrated source package without a registry, create a separate empty working directory and install the actual archive you prepared with explicit offline flags. Keep your own package.json separate from the source repository. The installed component contains index.html, sibling stylesheet/script, assets, manifest, documentation, examples and contracts. Its JavaScript expects that component's markup; it is not a framework import API. Serve the containing directory over local HTTP when running the example's local JSON fixture.

You can also install the umbrella archive, which includes each named component folder and gallery. Its gallery links expect those folder names. Do not move only a single script or copy one HTML file without relative dependencies.

## Verify and troubleshoot

- Direct standalone HTML should load native runtime and art from relative paths; examples and gallery preview are best tested through HTTP.
- An output of Expected but no matching model indicates a fixture or source mismatch; compare actual selector value and native event events.
- Missing image indicates path or package allowlist issue. Inspect installed paths and the appropriate edition; code-only packages intentionally substitute SVG.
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

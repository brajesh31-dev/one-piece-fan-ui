# One Piece Fan UI — Nautical Scrapbook

![Original unofficial One Piece-inspired nautical scrapbook](art/diary-cover.webp)

**25 independently functional controls · 26 original fan-inspired illustrations · 78 responsive browser cases · 26 local archive installation checks**

[Explore the live gallery](https://brajesh31-dev.github.io/one-piece-fan-ui/) · [Releases](https://github.com/brajesh31-dev/one-piece-fan-ui/releases) · [Packages](https://github.com/brajesh31-dev/one-piece-fan-ui/packages) · [Report an issue](https://github.com/brajesh31-dev/one-piece-fan-ui/issues/new/choose)

An ocean-blue, cream, coral and gold nautical scrapbook inspired by One Piece, featured in [Anime Corner's Summer 2026 rankings](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on peaceful fictional postcards, galley cards, crew stationery and decorative craft; no real transactions, sailing or external action.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. The optional registry edition is code-only, with neutral decorative placeholders.

## Table of contents

- [Live gallery and design](#live-gallery-and-design)
- [Quick start](#quick-start)
- [Installation and packages](#installation-and-packages)
- [Component catalog](#component-catalog)
- [Embedding and examples](#embedding-and-examples)
- [Architecture](#architecture)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Testing and quality](#testing-and-quality)
- [Release and security](#release-and-security)
- [Contribute and license](#contribute-and-license)
- [Learn through practical interactions](#learn-through-practical-interactions)

## Live gallery and design

[Open GitHub Pages](https://brajesh31-dev.github.io/one-piece-fan-ui/) to filter chapters, search plain-language descriptions and try panels inline or independently. The gallery uses ocean-blue, cream, coral and gold details with hand-inked imagery. Every artwork supports a working panel, rather than standing in for functionality.

![Island Postcard Album illustrated postcard strip](island-postcard-album/assets/island-postcard-album.webp)

The **Island Postcard Album** arranges five illustrated postcards with unique identity, captions, named bookmarks, layout and undo. Galley covers imaginary counts and queue state, Crew offers assignments and checklists, and Craft includes decorative designs and memory exercises.

| Section | Panels | Example |
| --- | ---: | --- |
| Postcards | 7 | Album ordering, filters and palette |
| Galley | 6 | Menu selection, fictional counts and queue |
| Crew | 6 | Role assignments, rota and stationery |
| Craft | 6 | Mosaic, memory and journal |

## Quick start

```bash
git clone https://github.com/brajesh31-dev/one-piece-fan-ui.git
cd one-piece-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Navigate to `http://127.0.0.1:8080/`. The standalone panels also work directly from their local HTML files; an HTTP server is needed for the JSON-backed embedding examples. No build step, account or network API is required to use them.

## Installation and packages

For the illustrated local archive (not a registry publication), use:

```bash
npm pack . --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-one-piece-fan-ui-0.1.0.tgz --ignore-scripts
```

After the code-only GitHub Packages release is published, authenticate using a classic token with `read:packages` as explained in [Installation](docs/INSTALLATION.md) and use:

```bash
npm install @brajesh31-dev/one-piece-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The component commands below target the GitHub registry only, not npmjs.org. They require the corresponding version to have been published. The local illustrated packages continue to work offline. See [package editions](docs/PACKAGES.md) for differences.

## Component catalog

The commands below are for the code-only registry edition **after publication**. Each panel's README also includes an offline archive command and links to its real example, contracts and tests.

| Original preview | Component | Chapter | Interaction | GitHub Packages install |
| --- | --- | --- | --- | --- |
| ![Illustration for Island Postcard Album](island-postcard-album/assets/island-postcard-album.webp) | [Island Postcard Album](island-postcard-album/) | Postcards | Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits. | `npm install @brajesh31-dev/one-piece-island-postcard-album@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Postcard Rack](postcard-rack/assets/postcard-rack.webp) | [Postcard Rack](postcard-rack/) | Postcards | Filter an imaginary rack of collected postcards by scene and saved favorites. | `npm install @brajesh31-dev/one-piece-postcard-rack@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Souvenir Tally](souvenir-tally/assets/souvenir-tally.webp) | [Souvenir Tally](souvenir-tally/) | Postcards | Record quantities in fictional market souvenir categories, with adjustable counts and an overall total. | `npm install @brajesh31-dev/one-piece-souvenir-tally@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Island Index](island-index/assets/island-index.webp) | [Island Index](island-index/) | Postcards | Sort fictional postcard groups by island name or collection size, with a live search. | `npm install @brajesh31-dev/one-piece-island-index@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Wax Seal](wax-seal/assets/wax-seal.webp) | [Wax Seal](wax-seal/) | Postcards | Design an original decorative wax seal with a short monogram, shape and color; no official symbol. | `npm install @brajesh31-dev/one-piece-wax-seal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Shell Catalog](shell-catalog/assets/shell-catalog.webp) | [Shell Catalog](shell-catalog/) | Postcards | Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog. | `npm install @brajesh31-dev/one-piece-shell-catalog@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Coastal Palette](coastal-palette/assets/coastal-palette.webp) | [Coastal Palette](coastal-palette/) | Postcards | Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and copy a local hex list. | `npm install @brajesh31-dev/one-piece-coastal-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Galley Menu](galley-menu/assets/galley-menu.webp) | [Galley Menu](galley-menu/) | Galley | Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice. | `npm install @brajesh31-dev/one-piece-galley-menu@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Citrus Crates](citrus-crates/assets/citrus-crates.webp) | [Citrus Crates](citrus-crates/) | Galley | Adjust imaginary crate capacities and count filled crates and spare slots. | `npm install @brajesh31-dev/one-piece-citrus-crates@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Tea Tray](tea-tray/assets/tea-tray.webp) | [Tea Tray](tea-tray/) | Galley | Arrange up to six fictional tea cups on an illustrated tray and clear individual positions. | `npm install @brajesh31-dev/one-piece-tea-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Recipe Card Tokens](recipe-card-tokens/assets/recipe-card-tokens.webp) | [Recipe Card Tokens](recipe-card-tokens/) | Galley | Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance. | `npm install @brajesh31-dev/one-piece-recipe-card-tokens@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Galley Tickets](galley-tickets/assets/galley-tickets.webp) | [Galley Tickets](galley-tickets/) | Galley | Manage sample galley order tickets, with priority insertion, first ticket completion and undo. | `npm install @brajesh31-dev/one-piece-galley-tickets@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Pantry Shelf](pantry-shelf/assets/pantry-shelf.webp) | [Pantry Shelf](pantry-shelf/) | Galley | Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only. | `npm install @brajesh31-dev/one-piece-pantry-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Crew Roles](crew-roles/assets/crew-roles.webp) | [Crew Roles](crew-roles/) | Crew | Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation. | `npm install @brajesh31-dev/one-piece-crew-roles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Chore Rota](chore-rota/assets/chore-rota.webp) | [Chore Rota](chore-rota/) | Crew | Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot. | `npm install @brajesh31-dev/one-piece-chore-rota@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Deck Bunting](deck-bunting/assets/deck-bunting.webp) | [Deck Bunting](deck-bunting/) | Crew | Design decorative pennants for a fictional celebration, adjusting count and alternating colors. | `npm install @brajesh31-dev/one-piece-deck-bunting@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Book Lending](book-lending/assets/book-lending.webp) | [Book Lending](book-lending/) | Crew | Lend fictional library titles to imaginary crew members, mark returns, and report available copies. | `npm install @brajesh31-dev/one-piece-book-lending@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Songbook Playlist](songbook-playlist/assets/songbook-playlist.webp) | [Songbook Playlist](songbook-playlist/) | Crew | Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio. | `npm install @brajesh31-dev/one-piece-songbook-playlist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Scrapbook Packing](scrapbook-packing/assets/scrapbook-packing.webp) | [Scrapbook Packing](scrapbook-packing/) | Crew | Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook. | `npm install @brajesh31-dev/one-piece-scrapbook-packing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Sail Swatch](sail-swatch/assets/sail-swatch.webp) | [Sail Swatch](sail-swatch/) | Craft | Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice. | `npm install @brajesh31-dev/one-piece-sail-swatch@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Seashell Mosaic](seashell-mosaic/assets/seashell-mosaic.webp) | [Seashell Mosaic](seashell-mosaic/) | Craft | Create a 4×4 original shell mosaic with optional mirror pairing and undo. | `npm install @brajesh31-dev/one-piece-seashell-mosaic@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Nautical Memory](nautical-memory/assets/nautical-memory.webp) | [Nautical Memory](nautical-memory/) | Craft | Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count. | `npm install @brajesh31-dev/one-piece-nautical-memory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Harbor Festival Poster](harbor-festival-poster/assets/harbor-festival-poster.webp) | [Harbor Festival Poster](harbor-festival-poster/) | Craft | Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission. | `npm install @brajesh31-dev/one-piece-harbor-festival-poster@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Photo Journal](photo-journal/assets/photo-journal.webp) | [Photo Journal](photo-journal/) | Craft | Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive. | `npm install @brajesh31-dev/one-piece-photo-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Souvenir Islands](souvenir-islands/assets/souvenir-islands.webp) | [Souvenir Islands](souvenir-islands/) | Craft | Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map. | `npm install @brajesh31-dev/one-piece-souvenir-islands@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |

## Embedding and examples

Each panel has an executable local example that loads its standalone HTML in an iframe and applies an actual sample interaction, with expected-state verification. Visit [Island Postcard Album example](island-postcard-album/examples/index.html) with the local server running; press **Run sample**. Examples are local and deliberately omit remote actions.

```html
<iframe src="island-postcard-album/index.html" title="Island Postcard Album interactive panel"></iframe>
```

See [examples guide](docs/EXAMPLES.md) and [architecture](docs/ARCHITECTURE.md). A machine-readable [catalog](catalog.json) links every component, independent package, fixture and test.

## Architecture

```text
index.html, gallery.js, gallery.css       # searchable gallery
art/diary-cover.webp                    # original unofficial cover
component-name/
  index.html, component-name.css, component-name.js
  assets/                               # original fan-inspired image
  component.json, package.json, LICENSE  # package & component metadata
  contracts/, types/, design/            # DOM and CSS design contracts
  docs/, examples/, tests/               # runbook, fixtures, interaction tests
docs/                                    # collection-level developer guides
tools/                                   # browser, static, pack and security validation
.github/                                 # CI, Pages, manual release/packages and templates
```

The gallery's iframe loads local component pages; component source uses native DOM APIs and CSS. There are zero runtime npm dependencies. Only the browser-test runtime uses version-locked development tooling.

## Accessibility and privacy

Native labels and controls, keyboard-accessible interactions, visible focus treatment, reduced-motion support and responsive panels are checked at 930, 390, and 320 CSS pixels. Component-specific [accessibility review guides](island-postcard-album/docs/accessibility.md) document the actual controls and feedback. No blanket accessibility certification is asserted.

No tracking, service calls, sign-in, external posting or database is required. Fictional state remains in the page; explicitly downloading an export creates a local file. Do not use the demos to store personal or sensitive information. See [privacy](docs/PRIVACY.md).

## Testing and quality

```bash
npm test                             # structural and component contract checks
npm run test:security                # local source/manifest safeguards
npm run test:pack                    # clean offline installation of 26 source archives
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser                 # 78 actual cases at three viewport widths
npm run test:examples                # executable fixture-driven embedding checks
```

[Testing guide](docs/TESTING.md) explains the gates, expected checks and how failures are investigated. Browser installer and audit require access to their own official services; the production panel and offline archive tests do not require network access.

## Release and security

- [Changelog](CHANGELOG.md) · [release process](docs/RELEASE.md) · [package editions](docs/PACKAGES.md)
- [Security policy](SECURITY.md) · [threat model](docs/THREAT_MODEL.md) · [dependency update policy](docs/DEPENDENCIES.md)

Pages publishes only after integrity and browser checks. A manually dispatched release workflow builds code-only, checksummed archives; a separate manual GitHub Packages workflow publishes only staged registry packages after checks. Nothing is published automatically to the public npm registry.

## Contribute and license

See [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md), [support](SUPPORT.md) and [attribution notice](NOTICE.md). Maintain a single `main` branch and one real changed path per commit. Keep changes independently reviewable and exercise their actual entry points.

[MIT software license](LICENSE) covers the original software only. Anime property and fan-inspired illustrations are not relicensed. No endorsement or affiliation.

## Learn through practical interactions

The four chapter categories group small independent state models rather than building a pretend external service. Begin by arranging the Island Postcard Album and preserving a named bookmark, then open Postcard Rack to investigate filtering. Those screens do not share state: moving a postcard does not mark another view as a favorite.

Read the [postcard tutorial](docs/TUTORIAL_POSTCARDS.md), [galley tutorial](docs/TUTORIAL_GALLEY.md) and [crew and craft tutorial](docs/TUTORIAL_CREW_CRAFT.md). Each contains concrete scenarios, fixture selectors, expected outcomes and links to actual standalone and embedded samples.

### Representative state transition

Island Postcard Album starts with five identities. Select Lantern Festival, move it to the first folio, set a new caption, and save a named bookmark. Switch layout and restore the bookmark. Undo restores state preceding restoration. Because order and caption identity are separate, moving must not assign the caption to a different postcard. The browser test verifies actual DOM order, names and layout restoration.

Galley Tickets differs: monotonically numbered tickets are appended or prepended based on priority, completion transfers first item to history, and Undo restores it to front. Same item name can appear more than once because each ticket has distinct ID. Crew Roles rejects duplicates when a role is held by a different member; Chore Rota rejects occupied slots and repeated members.

Photo Journal owns an array of entries and separately filters display by caption. Its explicit local export contains all surviving entries, even those hidden by query. This distinction between model and view is crucial when adding search. Each component data contract documents actual fields, constraints and expected state.

### Integration and archive workflow

Each component README links detailed guides, fixture-backed executable example, typed selectors, independent interaction test and contract test. Install illustrated local archives only after packing offline. Open the component's index.html in your local project package folder, or serve the complete folder on a loopback HTTP server. Keep CSS, JS and artwork in relative paths; there is no runtime framework constructor. Run the example under local HTTP so its same-origin fixture can load. This setup provides interaction without backend.

The code-only edition substitutes neutral geometric SVGs. GitHub Packages commands describe intended verified versions; authentication may be required. The illustrated preview does not grant permission to reuse fan-derived images or trademark material. No public npm registry. See [packages](docs/PACKAGES.md), [release](docs/RELEASE.md), [security](SECURITY.md).

### Manual QA and production maintenance

Try gallery filter and search from a clean server at 930, 390 and 320 CSS pixels. Check preview iframe resizes and component loads independently. At each width test mouse and keyboard; verify visible summary, focus transition, invalid or disabled state. A layout may look polished while model is incorrect, so tests use real control transitions and visible results rather than screenshots alone.

Static contract validates actual selectors, manifests, fixture and asset paths. Independent browser tests verify logic and responsive bounds; examples drive native inputs/buttons within same-origin iframes. Clean package checks use offline npm, scripts disabled, verify installed runtime and developer paths. Neutral edition has its own archive/browser gates. Pages assembly copies 205 intentional runtime/example files, and test uses built directory.

The source policy is zero production dependencies; only locked browser toolchain is used in development. Read-only security scan checks manifests and suspicious runtime primitives with separate advisory audit. These are limited checks not proof of permanent safety. Report reproducible bugs via issue forms, include fictitious data and commit, and use private vulnerability reporting for security issues.

### Engineering handbook

- [Architecture](docs/ARCHITECTURE.md), [decisions](docs/ARCHITECTURE_DECISIONS.md), [examples](docs/EXAMPLES.md)
- [Theme customization](docs/THEME_CUSTOMIZATION.md), [design system](docs/DESIGN_SYSTEM.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md)
- [Installation](docs/INSTALLATION.md), [packages](docs/PACKAGES.md), [dependencies](docs/DEPENDENCIES.md), [testing](docs/TESTING.md)
- [Threat model](docs/THREAT_MODEL.md), [privacy](docs/PRIVACY.md), [troubleshooting](docs/TROUBLESHOOTING.md), [FAQ](docs/FAQ.md)
- [Maintainers](docs/MAINTAINERS.md), [triage](docs/TRIAGE_RUNBOOK.md), [release](docs/RELEASE.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md)

This is a fictional creative UI scrapbook, not a navigation planner or official anime product. No songs, lyrics, audio recordings, real transactions, geographical routes, physical sail design or operational nautical instructions included. Only existing original fan-inspired local illustrations support the gallery. All examples independent and fictional.

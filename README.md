# One Piece Fan UI — Nautical Scrapbook

![Original unofficial One Piece-inspired nautical scrapbook](art/diary-cover.webp)

**25 existing independently functional controls · 26 existing fan-inspired illustrations · 78 source responsive cases defined · 24 verified strict code-only controls plus umbrella**

[Explore the live gallery](https://brajesh31-dev.github.io/one-piece-fan-ui/) · [Releases](https://github.com/brajesh31-dev/one-piece-fan-ui/releases) · [Packages](https://github.com/brajesh31-dev/one-piece-fan-ui/packages) · [Report an issue](https://github.com/brajesh31-dev/one-piece-fan-ui/issues/new/choose)

An ocean-blue, cream, coral and gold nautical scrapbook inspired by One Piece, featured in [Anime Corner's Summer 2026 rankings](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on peaceful fictional postcards, galley cards, crew stationery and decorative craft; no real transactions, sailing or external action.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. The historical v0.1.0 edition included HTML and neutral geometric SVG decoration. Verified strict GitHub v0.2.0 excludes all artwork and HTML and holds Island Postcard Album entirely source-only.

## Table of contents

- [Live gallery and design](#live-gallery-and-design)
- [Quick start](#quick-start)
- [Installation and packages](#installation-and-packages)
- [Component catalog](#component-catalog)
- [Native worked recipes](#native-worked-recipes)
- [Strict package inventory](docs/PACKAGES.md)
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

The original illustrated manifests remain private and include matching HTML/CSS/JS/art, not a registry redistribution grant. Existing local source pack/install checks cover 26 art-bearing archives. Historical v0.1.0 release with 28 explicit assets (26 archives plus manifests) and 26 historical public package versions remain immutable; see [historical release](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/tag/v0.1.0). That earlier edition contained HTML and neutral geometric SVG replacement art; no new version availability follows.

The separate verified strict GitHub v0.2.0 includes 24 generic original eligible JS/CSS controls and existing vetted generic type-only selector/fixture declarations plus umbrella. Island Postcard Album held entirely source-only for strict package due fixed CSS original WebP atlas; all 25 source controls remain in illustrated gallery. No source art or runtime rewritten. The strict payload includes audited exact eligible runtime/types, approved code-focused docs, original license and necessary metadata only, no HTML, source art, neutral SVG replacements, examples, named protected data beyond identity, new source-side declarations, media/audio or tools/dependencies.

25 identities per destination/scope form ×3 (GitHub organization, personal npm and organization npm) =75 verified offline variants. Public npm staging remains deferred. Verified GitHub umbrella @brajesh31-dev/one-piece-fan-ui@0.2.0; public npm not submitted. If you possess real verified archive, install in a clean offline consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Strict archive has no standalone HTML or images. Individually isolate consumer compatible native markup and labels before deferred script load; supply independently cleared presentation. Existing vetted type declarations describe native selector/fixture shapes, not runtime functions. See [Installation](docs/INSTALLATION.md), [Package editions](docs/PACKAGES.md) and [Release](docs/RELEASE.md). Preserve historical releases; no legacy publisher invocation for strict prep.

## Component catalog

All 25 original art and source chapters remain; new v0.2.0 GitHub status below is independently verified. Historical v0.1.0 versions preserved; existing component READMEs may retain their original historical install commands and example/contract links.

| Original preview | Component | Chapter | Interaction | Verified strict GitHub v0.2.0 |
| --- | --- | --- | --- | --- |
| ![Illustration for Island Postcard Album](island-postcard-album/assets/island-postcard-album.webp) | [Island Postcard Album](island-postcard-album/) | Postcards | Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits. | Source-only (fixed CSS WebP; historic v0.1.0 retained) |
| ![Illustration for Postcard Rack](postcard-rack/assets/postcard-rack.webp) | [Postcard Rack](postcard-rack/) | Postcards | Filter an imaginary rack of collected postcards by scene and saved favorites. | @brajesh31-dev/one-piece-postcard-rack@0.2.0 (GitHub verified) |
| ![Illustration for Souvenir Tally](souvenir-tally/assets/souvenir-tally.webp) | [Souvenir Tally](souvenir-tally/) | Postcards | Record quantities in fictional market souvenir categories, with adjustable counts and an overall total. | @brajesh31-dev/one-piece-souvenir-tally@0.2.0 (GitHub verified) |
| ![Illustration for Island Index](island-index/assets/island-index.webp) | [Island Index](island-index/) | Postcards | Sort fictional postcard groups by island name or collection size, with a live search. | @brajesh31-dev/one-piece-island-index@0.2.0 (GitHub verified) |
| ![Illustration for Wax Seal](wax-seal/assets/wax-seal.webp) | [Wax Seal](wax-seal/) | Postcards | Design an original decorative wax seal with a short monogram, shape and color; no official symbol. | @brajesh31-dev/one-piece-wax-seal@0.2.0 (GitHub verified) |
| ![Illustration for Shell Catalog](shell-catalog/assets/shell-catalog.webp) | [Shell Catalog](shell-catalog/) | Postcards | Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog. | @brajesh31-dev/one-piece-shell-catalog@0.2.0 (GitHub verified) |
| ![Illustration for Coastal Palette](coastal-palette/assets/coastal-palette.webp) | [Coastal Palette](coastal-palette/) | Postcards | Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and display a local hex list for manual copying. | @brajesh31-dev/one-piece-coastal-palette@0.2.0 (GitHub verified) |
| ![Illustration for Galley Menu](galley-menu/assets/galley-menu.webp) | [Galley Menu](galley-menu/) | Galley | Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice. | @brajesh31-dev/one-piece-galley-menu@0.2.0 (GitHub verified) |
| ![Illustration for Citrus Crates](citrus-crates/assets/citrus-crates.webp) | [Citrus Crates](citrus-crates/) | Galley | Adjust imaginary crate capacities and count filled crates and spare slots. | @brajesh31-dev/one-piece-citrus-crates@0.2.0 (GitHub verified) |
| ![Illustration for Tea Tray](tea-tray/assets/tea-tray.webp) | [Tea Tray](tea-tray/) | Galley | Arrange up to six fictional tea cups on an illustrated tray and clear individual positions. | @brajesh31-dev/one-piece-tea-tray@0.2.0 (GitHub verified) |
| ![Illustration for Recipe Card Tokens](recipe-card-tokens/assets/recipe-card-tokens.webp) | [Recipe Card Tokens](recipe-card-tokens/) | Galley | Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance. | @brajesh31-dev/one-piece-recipe-card-tokens@0.2.0 (GitHub verified) |
| ![Illustration for Galley Tickets](galley-tickets/assets/galley-tickets.webp) | [Galley Tickets](galley-tickets/) | Galley | Manage sample galley order tickets, with priority insertion, first ticket completion and undo. | @brajesh31-dev/one-piece-galley-tickets@0.2.0 (GitHub verified) |
| ![Illustration for Pantry Shelf](pantry-shelf/assets/pantry-shelf.webp) | [Pantry Shelf](pantry-shelf/) | Galley | Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only. | @brajesh31-dev/one-piece-pantry-shelf@0.2.0 (GitHub verified) |
| ![Illustration for Crew Roles](crew-roles/assets/crew-roles.webp) | [Crew Roles](crew-roles/) | Crew | Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation. | @brajesh31-dev/one-piece-crew-roles@0.2.0 (GitHub verified) |
| ![Illustration for Chore Rota](chore-rota/assets/chore-rota.webp) | [Chore Rota](chore-rota/) | Crew | Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot. | @brajesh31-dev/one-piece-chore-rota@0.2.0 (GitHub verified) |
| ![Illustration for Deck Bunting](deck-bunting/assets/deck-bunting.webp) | [Deck Bunting](deck-bunting/) | Crew | Design decorative pennants for a fictional celebration, adjusting count and alternating colors. | @brajesh31-dev/one-piece-deck-bunting@0.2.0 (GitHub verified) |
| ![Illustration for Book Lending](book-lending/assets/book-lending.webp) | [Book Lending](book-lending/) | Crew | Lend fictional library titles to imaginary crew members, mark returns, and report available copies. | @brajesh31-dev/one-piece-book-lending@0.2.0 (GitHub verified) |
| ![Illustration for Songbook Playlist](songbook-playlist/assets/songbook-playlist.webp) | [Songbook Playlist](songbook-playlist/) | Crew | Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio. | @brajesh31-dev/one-piece-songbook-playlist@0.2.0 (GitHub verified) |
| ![Illustration for Scrapbook Packing](scrapbook-packing/assets/scrapbook-packing.webp) | [Scrapbook Packing](scrapbook-packing/) | Crew | Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook. | @brajesh31-dev/one-piece-scrapbook-packing@0.2.0 (GitHub verified) |
| ![Illustration for Sail Swatch](sail-swatch/assets/sail-swatch.webp) | [Sail Swatch](sail-swatch/) | Craft | Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice. | @brajesh31-dev/one-piece-sail-swatch@0.2.0 (GitHub verified) |
| ![Illustration for Seashell Mosaic](seashell-mosaic/assets/seashell-mosaic.webp) | [Seashell Mosaic](seashell-mosaic/) | Craft | Create a 4×4 original shell mosaic with optional mirror pairing and undo. | @brajesh31-dev/one-piece-seashell-mosaic@0.2.0 (GitHub verified) |
| ![Illustration for Nautical Memory](nautical-memory/assets/nautical-memory.webp) | [Nautical Memory](nautical-memory/) | Craft | Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count. | @brajesh31-dev/one-piece-nautical-memory@0.2.0 (GitHub verified) |
| ![Illustration for Harbor Festival Poster](harbor-festival-poster/assets/harbor-festival-poster.webp) | [Harbor Festival Poster](harbor-festival-poster/) | Craft | Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission. | @brajesh31-dev/one-piece-harbor-festival-poster@0.2.0 (GitHub verified) |
| ![Illustration for Photo Journal](photo-journal/assets/photo-journal.webp) | [Photo Journal](photo-journal/) | Craft | Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive. | @brajesh31-dev/one-piece-photo-journal@0.2.0 (GitHub verified) |
| ![Illustration for Souvenir Islands](souvenir-islands/assets/souvenir-islands.webp) | [Souvenir Islands](souvenir-islands/) | Craft | Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map. | @brajesh31-dev/one-piece-souvenir-islands@0.2.0 (GitHub verified) |

## Native worked recipes

These 25 source-grounded synthetic examples reflect actual fixture and model logic, not a newly observed browser pass. Source named member inputs used in old examples are replaced by neutral host-owned values for new consumers. Songbook Playlist is fictional title-only ordering, no music, recognized passages, lyrics, audio or playback; this documentation audit does not execute local file exports, actual communications, bookings or external actions.

| Source chapter | Try | Expected | Model / embedding boundary |
|---|---|---|---|
| [Island Postcard Album](island-postcard-album/index.html) | Choose Lantern Festival, set zero-position, Move and switch Strip. | 5/5 UNIQUE · STRIP. | Five immutable art identities, order/caption/layout/bookmark state separated; verify named bookmark restores actual prior model. Fixed CSS WebP atlas makes whole component source-only in strict v0.2.0. |
| [Postcard Rack](postcard-rack/index.html) | Save Blue Harbor, select Harbor and favorites-only. | 1 POSTCARDS. | Favorites Set remains independent of visible scene filter; unsaving removes favorite without deleting source catalog. |
| [Souvenir Tally](souvenir-tally/index.html) | Add Cloth pennant to initial three model tokens. | 4 SOUVENIRS. | Local named counters and total; check decrement at zero before adding extra. No actual purchase, souvenir inventory or spending. |
| [Island Index](island-index/index.html) | Sort by count and search snow. | 1 ISLANDS. | Fixed fictional postcard categories and search projection, not real island geography. |
| [Wax Seal](wax-seal/index.html) | Switch Square and type ABC. | SQUARE SEAL. | Generic monogram shape and color only; no official symbol, credential, signature or forgery. |
| [Shell Catalog](shell-catalog/index.html) | Add default Spiral specimen twice. | 1 SHELLS. | Duplicate-name rejection; optional local JSON definitions, no real specimen identification or actual export here. |
| [Coastal Palette](coastal-palette/index.html) | Set first swatch #008877 then Swap with second. | #b44b3b · #008877 · #dca53e · #fff8e4. | Selected index replacement, adjacent swap disabled at last slot. Text hex list displayed for manual copying; no clipboard API or physical ink guidance. |
| [Galley Menu](galley-menu/index.html) | Select two different fictional menu cards. | 2 MENU CARDS. | Toggle local selection Set, not dietary information, ordering or real meal. |
| [Citrus Crates](citrus-crates/index.html) | Set tokens 12 at capacity six. | 2 CRATES · 0 FREE SLOTS. | Ceiling division and remainder capacity, integer constraints; zero tokens gives zero crates, invalid blank/negative clears output. Not actual packaging or freight calculation. |
| [Tea Tray](tea-tray/index.html) | Activate empty Tray slot 2. | 3/6 CUPS. | Six local cells, occupied click toggles/removes decorative token; no actual food service. |
| [Recipe Card Tokens](recipe-card-tokens/index.html) | Set decorative token sets to three. | 15 STICKERS. | Paper-sticker counts only; no ingredients, cooking or dietary quantities. |
| [Galley Tickets](galley-tickets/index.html) | Add default ticket, choose Fruit/priority, add and Serve. | 1 WAITING. | Local monotonically assigned ticket IDs, priority prepends, serve first and Undo restores history; no orders or payment. |
| [Pantry Shelf](pantry-shelf/index.html) | Add default mock Tea label twice. | 2 LABELLED ITEMS. | Existing item plus valid add; duplicate label rejected. Synthetic shelf labels only, not physical storage or inventory service. |
| [Crew Roles](crew-roles/index.html) | Assign first synthetic host member to first role; choose different neutral host member and Songbook keeper, assign. | 2 ASSIGNED. | Host values generic; reject role held by another key and allow reassignment. Songbook role text only, no media/playback. |
| [Chore Rota](chore-rota/index.html) | Add first mock time slot; choose Midday and separate neutral host member, add. | 2/3 SLOTS. | Three exact symbolic slots; reject occupied slot or duplicate member. Named source input options excluded; no actual work schedule. |
| [Deck Bunting](deck-bunting/index.html) | Set count nine and first color #ffcc00. | 9 PENNANTS. | Decorative SVG shape count and alternating fills, not deck construction, sailing or real equipment. |
| [Book Lending](book-lending/index.html) | Lend default title once, then repeat. | 2 AVAILABLE. | Three fictional titles, only one active borrower per title, local return clears; use neutral host member values. No actual borrowing or payment. |
| [Songbook Playlist](songbook-playlist/index.html) | Choose fourth fictional title and move to first slot. | 4 SONGS. | Fixed original text-only title array; move removes/reinserts same title. Optional local JSON definition, no song reproduction, lyrics, notes, audio or playback and no export here. |
| [Scrapbook Packing](scrapbook-packing/index.html) | Check a stationery item; Pack all. | 5/5 PACKED. | Local readiness Set or list only; no travel gear, survival or actual packing advice. |
| [Sail Swatch](sail-swatch/index.html) | Select Check motif and first color #ffcc00. | CHECK SWATCH. | Decorative CSS fabric motif, not functional sail design, sailing or navigational advice. |
| [Seashell Mosaic](seashell-mosaic/index.html) | Activate Tile 1 empty with mirror enabled. | 2/16 TILES. | Paired grid painting, snapshot undo restores both; not real shell collecting/physical crafting. |
| [Nautical Memory](nautical-memory/index.html) | Reveal Cards 1 and 6. | 1/4 PAIRS · 1 MOVES. | Fixed decorative matching deck and attempt count; mismatch/hide separate state, no gambling. |
| [Harbor Festival Poster](harbor-festival-poster/index.html) | Enter Lantern Night and select Night theme. | Lantern Night headline. | Local poster title/theme CSS preview, no actual event submission or invitation. |
| [Photo Journal](photo-journal/index.html) | Add default synthetic caption, filter to garden. | 0/1 ENTRIES. | Filter controls visibility but retains model array; optional local complete JSON export definition, no real memories or actual file exported here. |
| [Souvenir Islands](souvenir-islands/index.html) | Click first collectible on fictional island chart. | 1/4 COLLECTED. | Local decorative token Set and counts, no geographic route, navigation, location tracking or collecting real objects. |

The complete original illustrated component guidance and fixture examples remain linked; use source page and matching IDs as reference for separately supplied compatible host markup. The 24 eligible scripts are immediately executed IIFEs, not exported constructors or documented custom event API. Existing generic type-only selectors and fixture definitions are not runtime objects. Each consumer runs one standalone document before loading installed JS/CSS. Actual installed response bytes must match audited source, not a source fallback.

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

The gallery's iframe loads local component pages; component source uses native DOM APIs, document-global selectors and CSS. Strict installed consumers supply their own compatible markup/labels and separate isolated document. There are zero runtime npm dependencies. Only the browser-test runtime uses version-locked development tooling.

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

Historical v0.1.0 neutral HTML/SVG release and package workflow evidence remain immutable. Verified strict GitHub v0.2.0 requires source and separate actual installed/browser/allowlist checks at exact SHA; Pages, named GitHub release, package visibility, security/advisory and offline prep are independent results. Public npm staging deferred; new GitHub versions and named prereleases are verified.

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

The historical v0.1.0 edition substituted neutral geometric SVG and included HTML. Verified strict GitHub v0.2.0 has no HTML/artwork (including neutral replacements), source examples/new declarations/media; Island Postcard Album held. Old install commands refer to historical versions and are not new release evidence. Public npm staging deferred. See [packages](docs/PACKAGES.md), [release](docs/RELEASE.md), [security](SECURITY.md).

### Manual QA and production maintenance

Try gallery filter and search from a clean server at 930, 390 and 320 CSS pixels. Check preview iframe resizes and component loads independently. At each width test mouse and keyboard; verify visible summary, focus transition, invalid or disabled state. A layout may look polished while model is incorrect, so tests use real control transitions and visible results rather than screenshots alone.

Static contract validates actual selectors, manifests, fixture and asset paths. Independent browser tests verify logic and responsive bounds; examples drive native inputs/buttons within same-origin iframes. Clean package checks use offline npm, scripts disabled, verify installed runtime and developer paths. Historical neutral edition gates are separate from strict archive/installed response verification. Pages assembly copies 205 intentional runtime/example files, and test uses built directory.

The source policy is zero production dependencies; only locked browser toolchain is used in development. Read-only security scan checks manifests and suspicious runtime primitives with separate advisory audit. These are limited checks not proof of permanent safety. Report reproducible bugs via issue forms, include fictitious data and commit, and use private vulnerability reporting for security issues.

### Engineering handbook

- [Architecture](docs/ARCHITECTURE.md), [decisions](docs/ARCHITECTURE_DECISIONS.md), [examples](docs/EXAMPLES.md)
- [Theme customization](docs/THEME_CUSTOMIZATION.md), [design system](docs/DESIGN_SYSTEM.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md)
- [Installation](docs/INSTALLATION.md), [packages](docs/PACKAGES.md), [dependencies](docs/DEPENDENCIES.md), [testing](docs/TESTING.md)
- [Threat model](docs/THREAT_MODEL.md), [privacy](docs/PRIVACY.md), [troubleshooting](docs/TROUBLESHOOTING.md), [FAQ](docs/FAQ.md)
- [Maintainers](docs/MAINTAINERS.md), [triage](docs/TRIAGE_RUNBOOK.md), [release](docs/RELEASE.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md)

This is a fictional creative UI scrapbook, not a navigation planner or official anime product. No songs, lyrics, audio recordings, real transactions, geographical routes, physical sail design or operational nautical instructions included. Only existing original fan-inspired local illustrations support the gallery. All examples independent and fictional.

## Verified strict v0.2.0 distribution

The [verified inventory](docs/STAGING-INVENTORY.md) records 25 new public GitHub v0.2.0 package versions and named prereleases with 75 matching attachments, including a separate umbrella. All 26 historical v0.1.0 public versions and the original release with 28 attachments remain unchanged. Fifty npm variants prepared offline only. All 51 canonical Pages routes, sitemap and robots.txt returned HTTP 200.

    npm install @brajesh31-dev/one-piece-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts

## Verified public release-file download

[Umbrella v0.2.0 archive](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/download/v0.2.0/brajesh31-dev-one-piece-fan-ui-0.2.0.tgz) · [Coastal Palette v0.2.0 archive](https://github.com/brajesh31-dev/one-piece-fan-ui/releases/download/coastal-palette-v0.2.0/brajesh31-dev-one-piece-coastal-palette-0.2.0.tgz). Both actual signed-out downloads matched recorded SHA-256 and installed successfully in independent clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; public release archives are a separate route. Use exact versioned release links rather than Latest for preview releases. Public npm staging remains deferred.

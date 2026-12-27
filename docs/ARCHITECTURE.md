# Architecture

The root gallery builds cards from its chapter catalog, filters by category/search and previews the selected standalone HTML page in a same-origin iframe. Each component keeps its own CSS, script, art and manifest, with no runtime framework or npm dependencies.

The independent component manifest points to DOM contracts, design tokens, example and browser test. The root catalog indexes them. Per-component fixture/contract checks catch mismatched IDs, package names, paths and expected state. The browser runner loads each scenario and checks actual control transitions. Examples load a local fixture, interact with native controls and compare output text; they are not replacements for the deeper scenario tests.

Development-only dependencies are version and integrity locked under tools/test-runtime. Pages assembly copies runtime HTML, CSS, JS, art and executable examples. Historical v0.1.0 staging substituted neutral decoration and HTML. Verified strict GitHub v0.2.0 excludes all artwork/HTML, holds Island Postcard Album and preserves exact original eligible JS/CSS and vetted type-only declarations.

See [testing](TESTING.md) and [package editions](PACKAGES.md).

## Chapter behavior and boundaries

| Chapter | Representative state | Persistence / output |
| --- | --- | --- |
| Postcards | five-item permutation, bookmarks, filter Sets, label array, swatches | local; shell catalog exports records |
| Galley | selection Set, integer arithmetic, slot array, queue & history, shelf labels | local menu names download; no transactions |
| Crew | role mapping, slot mapping, SVG settings, loan map, sequence and checkboxes | local title exports; no real personnel or service |
| Craft | gradients, mirrored array/history, match deck, poster, note array, collectible Set | local journal JSON and decorative previews |

A cross-panel workflow is a learning exercise, not a shared data store. Saving a postcard does not automatically add journal entries. Every panel owns its own current document state.

## Lifecycle and feedback

On initial load each script queries its page's controls and outputs. Most construct a local state model or derive preview directly from input values, then call draw. User events update or validate state; rendering reconstructs selected rows or native buttons where needed. Named controls and summary provide observable consequences. The gallery uses a same-origin iframe and ResizeObserver to adjust height of one active demo, rather than executing all 25 scripts concurrently in its root document.

For validation, some controls reject a proposed edit (duplicate shell name, crew role conflict, chore slot/member conflict and blank caption) before changing model. Input-derived previews such as Citrus Crates instead clear invalid output and display INVALID. Preserve this important semantic difference. Tests verify both behavior and feedback.

## Data and asset contracts

Each component manifest maps entry, style, script, art, typed selector definitions, controls, test, example and scenario. Those are local developer interfaces, not service APIs. Component build and stage tooling consume the same inventory. Static contract tests cross-check declared files, IDs, token definitions and fixture expectations. Real browser tests then exercise actual event handlers and computed state; both layers are necessary.

The Pages build copies a deliberate runtime-and-example subset. Tooling, test fixtures, package manifests and policy documents stay in the repository unless required by the executable example. Historical neutral stage changed art references. Verified strict GitHub v0.2.0 does not rewrite art dependencies, holds Island Postcard Album and leaves source intact. See [decision records](ARCHITECTURE_DECISIONS.md), [performance](PERFORMANCE.md) and [package editions](PACKAGES.md).

## Worked lifecycle: album identity and history

Island Postcard Album owns five immutable identity indices, an ordered permutation, captions indexed by identity, selected index, layout, history and named bookmark map. Render derives folio index from position but resolves image and caption via identity. Moving the selected postcard splices out one identity and inserts once; the invariant is five distinct identities regardless of order. Changing position alone does not move it until Move. Accepted caption edit stores prior state; empty caption reports error without mutating album. Bookmark names are trimmed and map to a cloned album; same-name save replaces that bookmark. Restore clones stored state and stores prior album in undo history. Undo restores album state but not the bookmark map itself. Test selection, move, unique count, caption, bookmark restoration and undo across layouts; avoid keying captions by position.

## Worked lifecycle: separate filter and model

Postcard Rack's records never change; favorites are a separate Set. Filtering by scene and favorites applies predicates only to render, so hiding an item does not remove it. Galley Menu's Set decouples selection from rendered button pressed state. Photo Journal's caption query filters displayed rows, but export serializes the complete surviving array. Zero visible records need not imply zero stored records. In component tests inspect summary semantics, row count and where available the explicit download contents.

## Worked lifecycle: constrained maps and derived previews

Crew Roles maps member to role; another member holding that role blocks mutation. Chore Rota checks slot availability and unique member before adding a record. Neither models a real schedule. Citrus Crates computes a derived count and spare capacity from integer inputs; invalid values clear display rather than changing a persistent model. Recipe Card Tokens multiplies decorative sticker quantities and validates all bounds. Do not treat computations as physical handling or dietary advice.

The gallery creates one same-origin iframe, while standalone components use relative art paths and native input/change handling. Integration code assigning a DOM value without dispatching the relevant event does not reproduce the actual model transition. The example harness uses both bubbling input and change. State is ephemeral, and export features have no import or network endpoint. Use the manifest/contract fixtures to identify actual integration points.

## Dependencies and artifacts

The historical illustrated/neutral umbrella contains original gallery and 25 component folders. Strict candidate umbrella has 24 eligible components and no complete gallery/HTML or artwork. Individual candidates omit those too. The locked Playwright toolchain is only used for development and CI, not by the runtime page. The package verifier unpacks and installs each archive in a separate temporary npm cache/install directory to catch omitted paths.

Historical v0.1.0 neutral staging copied files and substituted art. Verified strict GitHub v0.2.0 instead uses exact eligible JS/CSS and old audited generic type-only selector/fixture declarations plus approved docs/license/metadata. No HTML/art/examples/new declarations; hold Island Postcard Album instead of rewriting dependencies. Separate original source browser, strict local install, installed runtime response bytes and registry proof are independent.

## Consumer isolation

Each generic script is a DOM IIFE with document-global selectors, not exported constructor/custom event API. Existing audited declaration files are type-only selector/fixture shapes. Consumer supplies compatible labelled host document before deferred script load and cleared visuals. Source named member markup for Crew Roles, Chore Rota and Book Lending stays source-only; use neutral synthetic host values. Verify actual installed script/style HTTP response bytes and paths, using source markup/art solely as separately authorized outside-archive fixtures, no source fallback. Songbook Playlist is text-only, no music/audio/playback. See [Package inventory](PACKAGES.md), [Installation](INSTALLATION.md).

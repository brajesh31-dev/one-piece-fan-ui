# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package staging rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=island-postcard-album`. Contract tests can also be run directly with `node --test island-postcard-album/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.

## Gate definitions and evidence

| Gate | Scope | Expected evidence |
| --- | --- | --- |
| Static contract | 25 components, control/output IDs, files, typed selectors, fixtures | 25 passing cases, no missing assets |
| Original browser | 25 standalone panels + gallery at three widths | 78 actual interaction/viewport cases |
| Example browser | independent iframe example for each panel, three widths | 75 verified fixture cases |
| Source package | each of 25 + umbrella, clean temporary install/cache | 26 explicit offline archive installs |
| Historical neutral v0.1.0 staging | equivalent package set, neutral SVG and HTML | historic 26 archive shape only |
| Verified strict GitHub v0.2.0 | 24 eligible + umbrella, distinct 3 forms | 75 verified offline variants, actual archive/export/original byte proof |
| Code-only browser & examples | same staged source and fixture behavior | 153 actual cases |
| Built Pages examples | explicit 205-file runtime/example artifact | 75 actual cases and 205 exact source bytes |

These counts describe the implemented suite, not a claim that future runs cannot fail. Source and code-only production runtimes have zero npm dependencies. The browser development runtime is version/integrity locked and audited independently. Advisory audit and managed browser downloads require access to their official services. If an installer fails, record the failure, do not claim managed CI success based only on an already-installed local browser.

## Targeted defect reproduction

1. Start with a fresh local server and initial state.
2. Reproduce on the relevant standalone panel rather than only a gallery preview.
3. For a fixture failure, inspect actual selectors and state values; the fixture drives native button events and bubbling input/change. Confirm expected values match independently verified behavior.
4. Use TEST_ONLY to restrict browser testing while debugging, then run all cases when finished.
5. For failure in archive installs, use clean cache and explicit offline flags; check actual included files and package private guard, not just npm exit code.

The album test checks move, captions, named bookmark restore and Undo. The palette test checks swapped hex order; the crate test checks spare space. The chore rota tests duplicate member detection. The memory game checks pair, moves and reset. These examples show why a screenshot is insufficient: test transitions, derived state and rejected actions.

## Confirm the Pages artifact

The builder creates an explicit 205-file artifact: root gallery runtime, cover and catalog, and eight runtime/example paths per component. The example suite can be pointed at the assembled directory, checking actual path resolution without depending on files omitted from the artifact. After publication, require successful verify/deploy jobs at the exact main commit, then compare live asset bytes. No release or package delivery claim before verification.

For manual accessibility review see [accessibility](ACCESSIBILITY.md); for issue handling see [triage runbook](TRIAGE_RUNBOOK.md).

## Worked regression walkthrough

Suppose the album loses a caption when Lantern Festival is moved to the first folio. Reproduce on a fresh standalone page: select Lantern Festival, enter a distinctive caption and save; then Move to first position. Inspect rendered print and selected caption field. If a caption changes identity, review order splice logic and caption indexing by postcard identity. Do not change the test to accept wrong caption. Save a bookmark, switch layout, restore and Undo; ensure history restores last prior album rather than entire bookmark map.

For an apparent fixture failure in Crew Roles, start empty. Assign first member, select Nami, attempt same role; model rejects conflict, preserving one assignment. Pick another role and confirm two. Programmatically assigning a select value without native events only changes the field; press Assign to trigger model transition.

Postcard Rack's Save/Unsave buttons may be recreated or disappear after filtering. A selector based on stale row positions can fail even if UI works. Use a named button on a fresh initial page, and compare exact summary; test separately the no-results state and returning to All. If modifying a fixture, verify result independently before changing expected text. The original component browser test exercises interactions beyond the sample.

## Package archive evidence

The offline gates use fresh temporary directories, explicit offline configuration, no lifecycle scripts, and validate installed files. Inspect archive names and content rather than relying on working local node_modules. Historical illustrated source and neutral v0.1.0 archives contain source/neutral HTML/art and examples. Strict v0.2.0 has only 24 eligible JS/CSS and existing vetted generic type-only declarations, approved code docs/license/metadata; no HTML, art/neutral replacements/examples/new declarations/media. Island Postcard Album source-only. Verify exact exports, original code/type hash and actual installed JS/CSS response paths and byte provenance in individual/umbrella cases. Authorized source markup/art separate fixture only; source fallback not package proof.

Before dispatching any publication, ensure the checked archive is the actual one being published. Compute digest bytes and compare to generated manifests. A version conflict or mismatch is not resolved by overwriting. Read [release](RELEASE.md) for exact preflight and retry boundaries.

## Strict installed boundary and benign fixtures

Source suite covers 78 width cases and 75 executable examples. Use [native worked recipes](../README.md#native-worked-recipes) for actual outcomes. Crew Roles, Chore Rota and Book Lending host input names generic, source named fixture values must not become package content. Synthetic capacity and role rejection, exact queue order/Undo, journal filtered vs full records are real local state constraints. Songbook Playlist is original fictional title array; no music, lyrics, audio or playback. No actual file export executed by docs audit. Source size/count and navigation-themed decoration are not operational craft, dietary, physical sail or nautical guidance.

Record exact source SHA, candidate digest and installed path/byte evidence, browser/version and result/limitations. Historical neutral-stage success is not strict v0.2.0 success. Public npm staging deferred. Hosted source and security results and verified external releases are independent.

## Observed strict-edition CI evidence

[Source gate](https://github.com/brajesh31-dev/one-piece-fan-ui/actions/runs/52115970954): all 25 existing type declarations and 75 new native edge browser cases (348 actions, 525 assertions). [Installed package gate](https://github.com/brajesh31-dev/one-piece-fan-ui/actions/runs/52115970991): 144 browser cases and 288 exact actual HTTP JS/CSS response-byte comparisons. [Pages](https://github.com/brajesh31-dev/one-piece-fan-ui/actions/runs/52115971067), [CodeQL](https://github.com/brajesh31-dev/one-piece-fan-ui/actions/runs/52115970765) (both languages) and [security dependency audit](https://github.com/brajesh31-dev/one-piece-fan-ui/actions/runs/52115788860) passed. The only subsequent prepublication source change was to the native test harness to select underlying dropdown values explicitly, not any runtime/dependency.

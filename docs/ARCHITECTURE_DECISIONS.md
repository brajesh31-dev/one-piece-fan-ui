# Architecture decision record: independent panels and dual distributions

## ADR-01 — standalone native documents, no runtime framework

**Context:** The collection should allow each of 25 illustrated controls to run independently, be locally installed, and render in a searchable gallery. A framework runtime would impose a shared dependency, more setup and cross-component lifecycle coupling.

**Decision:** Each component has its own HTML, CSS, JavaScript and asset, with no production npm dependency. The gallery previews the selected page in a same-origin iframe. Components use native elements, explicit selectors and local state.

**Tradeoffs:** Standalone modules have separate documents and do not share a state store. Host integration must preserve sibling file paths and same-origin setup for examples. The gallery must size its iframe and manage observation separately. Those boundaries are deliberate, not evidence of missing cross-panel synchronization.

## ADR-02 — test fixtures as executable examples

**Context:** A screenshot only proves appearance. User-facing controls should exercise real state transitions.

**Decision:** Every standalone component has an independent behavioral browser scenario and a JSON example fixture. The example harness interacts with actual form controls, verifies expected output and supports reload. Contracts document real selector and option values.

**Tradeoffs:** Fixture-driven samples only demonstrate selected representative transitions; the deeper scenario captures additional boundaries. DOM changes require corresponding updates to contracts and examples. Expected values must be independently derived and tested, not changed to conceal a regression.

## ADR-03 — source artwork separation

**Context:** Original fan-inspired artwork is part of the illustrated gallery but software licensing excludes that art and underlying anime property.

**Decision:** Illustrations remain in the source checkout and verified Pages runtime. All source manifests are private to prevent accidental registry publication. Historical v0.1.0 separate staging replaced WebPs with neutral SVGs and included HTML. Verified strict GitHub v0.2.0 instead contains exact generic JS/CSS and vetted existing type-only declarations plus approved docs/license/metadata; no HTML/art/examples, Island Postcard Album held due CSS dependency. Separately authorized actual publication only after strict checks; public npm staging deferred.

**Tradeoffs:** The historic neutral edition looks different but preserved source interaction; strict candidate contains no complete page, markup or visual assets. Consumers need compatible native host documents and independently cleared art. Historical artifacts remain unchanged. Automatic GitHub source archives remain associated with public source tags. Do not publish or change package visibility until scope, authentication and quota are verified.

## ADR-04 — verified main and independently reviewable paths

**Context:** The owner requires one main branch, no history rewrites and one real changed path per commit.

**Decision:** Preserve prior main history, append actual changed paths, prepare release workflows only after local verification. Deploy Pages only after CI gates. Release and registry are manual, specific, verified operations. Do not generate branches, artificial commits or automated update PRs merely to satisfy a count.

**Tradeoffs:** Many meaningful file paths create long history; exact parent/tree proofs and final CI gate support auditability. No history force-update to reorder prior work. See [contributing](../CONTRIBUTING.md) and [release](RELEASE.md).

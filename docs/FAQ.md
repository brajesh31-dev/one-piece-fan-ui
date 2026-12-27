# Frequently asked questions

## Is this an official anime product?

No. It is an independent fan-inspired software collection with original generated illustrations and original source software. The software-only MIT grant excludes fan imagery and underlying anime property. See [attribution](../NOTICE.md).

## Do the panels share data?

No. Each standalone page owns a small local state model. The gallery iframe previews the selected page. Examples send no external request beyond same-origin fixture and asset loading. Reopening or refreshing generally recreates baseline state. Some panels have explicitly labeled local JSON downloads, but exports are independent files, not synchronized records.

## Are galley panels real kitchen tools?

No. Selection, fictional tickets, crate slots and recipe-card stickers demonstrate independent UI state models. No food orders, dietary advice, physical capacity guidance or nutrition calculation. The decorative island chart is not a route planner and sail swatch is not a functional sail design.

## Why can journal show zero entries while export is enabled?

The filter controls rendered visibility rather than model state. Photo Journal summary reports visible/total entries. Export serializes all surviving entries. Postcard Rack keeps favorites when filtering by scene; hiding a card does not unsave it.

## Why is an action disabled?

Souvenir Tally disables Remove at zero for selected item; Coastal Palette disables Swap for final position; empty menu selection disables Export; empty queue disables Serve; disabled Undo denotes no history. Observable local conditions, not network errors.

## Can I install the artwork from a public npm registry?

The illustrated source manifests are private to protect against accidental registry publishing. Offline local tarballs are tested. Historical v0.1.0 used neutral SVG/HTML. Verified strict GitHub v0.2.0 has no artwork or HTML, only audited eligible original JS/CSS, existing vetted declarations and approved docs/license/metadata. Island Postcard Album source-only. Public npm staging deferred; actual new publication requires independent verification. See [package editions](PACKAGES.md).

## Do tests prove every interaction is accessible and secure?

No. Native control/feedback, viewport and actual interaction tests, static security checks and locked advisory audits are useful layers. They do not establish full WCAG certification or absence of all vulnerabilities. Review [accessibility](ACCESSIBILITY.md), [testing](TESTING.md), [threat model](THREAT_MODEL.md), and report issues through the proper route.

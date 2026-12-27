# Accessibility engineering and manual inspection

This collection uses native form controls, visible feedback, and accessible names where dynamic controls need them. It has actual responsive browser checks for 25 components plus the gallery at 930, 390 and 320 CSS pixels. Those checks are meaningful, but they are not an accessibility certification; manual assessments are still necessary.

## Review setup

Use a local HTTP server, a modern browser and keyboard. Begin at the gallery, check category/search controls, choose Try panel, and follow the standalone link. Then repeat at narrow width and with reduced motion. Vary browser zoom to 200%. Avoid judging success from artwork alone: labels, summaries, amounts and ready/invalid status convey model state independently.

## Component-specific review matrix

| Feature | Test with keyboard | Check feedback |
| --- | --- | --- |
| Island Postcard Album | Tab to named postcard, Enter, select position, Move | aria-pressed, folio order, named bookmark, Undo |
| Postcard Rack | select scene, toggle favorites, save/unsave | count incl. zero, pressed state |
| Souvenir Tally | select item, Add/Remove | textual counts, disabled zero removal |
| Wax Seal | native shape/color/monogram | textual shape summary, SVG text |
| Galley Tickets | select dish, priority, Add/Serve/Undo | numbered order, disabled boundary |
| Tea Tray | activate named slot, choose empty | position/color names and count |
| Crew Roles/Chore Rota | select and assign | conflict status, unchanged count |
| Memory | reveal named cards by Enter | numbered labels, moves and matched disabled |
| Photo Journal | enter caption, save/search/remove | visible/total, disabled export |
| Seashell Mosaic | activate labeled tile then Undo | focus preservation, mirror pair count |

For other controls, open their own accessibility review guide from the catalog. Dynamic redraws can recreate nodes; some explicitly restore focus, others may require moving to another reachable control. Record this behavior, particularly when a button disappears or disables after activation.

## Layout and motion

At each test width verify document horizontal scroll does not exceed viewport. Check form controls, labels and status wrap naturally. The component preview iframes resize to the embedded content; check the standalone panel as well. At reduced motion, gallery scroll selection avoids smooth scrolling. The test configurations use reduced motion at 320 CSS pixels.

Art may be decorative when independent model labels supply the same information. Do not place essential instruction solely in image pixels or create duplicate spoken labels without reviewing impact. Historical v0.1.0 neutral SVG fallback preserved the older edition. Strict v0.2.0 contains no artwork or HTML; Island Postcard Album held. Host-provided labels, markup, contrast and isolation require independent accessibility review.

## Report and regression

Use the accessibility issue form with commit, component, browser, viewport, assistive technology where relevant, focus sequence and observed versus expected result. Include only fictional example content. If a genuine security issue occurs, use the private security process. For fixes update source and tests together, then repeat real browser cases and manual review. See [testing](TESTING.md), [contribution guide](../CONTRIBUTING.md) and [support](../SUPPORT.md).

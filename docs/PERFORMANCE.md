# Runtime, responsiveness and performance review

Production panels have no npm runtime dependencies, build-time framework or remote API. Their own HTML/CSS/JavaScript and local illustrations are loaded independently; the gallery's cards use lazy image loading, and a same-origin iframe previews one selected component at a time.

## What loads when

The gallery initializes cards from its chapter catalog, creating image previews and action links. Category and text filters toggle visibility on existing cards. The selected component's standalone document loads into the iframe. A ResizeObserver updates preview height from its rendered main content. If the iframe cannot be inspected, the gallery does not rely on external data.

Individual panels create and update local DOM elements or SVG artwork for state transitions. For example, the tray computes filled count and token sum from three slots, contact sheet filters six fixed proof labels, print layout rebuilds at most nine sample print cards, and memory has eight card buttons. These intentionally bounded demos avoid implying support for arbitrary production-scale inventories or untrusted external records.

## Measurements and review

No benchmark score is claimed. On a local server, inspect devtools network requests and confirm entry points and assets resolve locally. Use browser performance tools to record a representative interaction, such as moving an album postcard, updating bunting count or filtering postcard rows. Compare before/after on the same device and viewport; do not use one load timing to assert absolute performance quality.

- Confirm horizontal overflow check at 930, 390 and 320 CSS pixels.
- Inspect whether images decode successfully and are only attached through expected relative paths.
- Check that repeated controls do not create duplicate event listeners or stale observers.
- Ensure filters do not trigger unintended network calls or external images.
- Check any new CSS animations with reduced-motion enabled; avoid gratuitous effects.

The 26 source WebP illustrations are intentional project assets, while historical v0.1.0 staging substituted neutral SVGs. Verified strict GitHub v0.2.0 omits all art/HTML, and holds coupled Island Postcard Album. Distribution boundaries are not reasons to delete tested source imagery. Verify installed consumer performance separately.

## Maintenance implications

If adding a component, prefer small state models with explicit limits and cheap DOM feedback. Validate edge cases (empty, maximum, invalid, undo) and preserve uniqueness constraints. If a future design genuinely needs hundreds of rows, virtualization or incremental rendering may be justified; benchmark that scenario before introducing dependencies. See [architecture](ARCHITECTURE.md) and [testing](TESTING.md).

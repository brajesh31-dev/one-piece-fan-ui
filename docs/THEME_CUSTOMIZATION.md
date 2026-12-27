# Theme customization without breaking interaction

The gallery follows a quiet illustrated nautical scrapbook: ocean blue, coral red, warm cream and gold. Each panel owns a stylesheet; there is no global theme system. Consult local design/tokens.json and component design guide for exact values.

## Add overrides in a reviewed local experiment

Create a separate stylesheet loaded after the component stylesheet. Begin with one color or border variable; retain IDs and classes referenced by JavaScript. Host document CSS does not cross the iframe boundary. For direct embedding, scope overrides so other controls don't inherit them unintentionally.

At [Coastal Palette](../coastal-palette/index.html), retain textual hex list and disabled Swap for final slot independently of color styling. [Wax Seal](../wax-seal/index.html) redraws SVG geometry from input values, not a CSS-only class. [Sail Swatch](../sail-swatch/index.html) generates inline CSS gradients; overriding fabric background masks its interaction. Island Postcard Album positions five postcards by identity: changing background-size indiscriminately may break crops.

## Verify visual and keyboard meaning

Test controls at 930, 390 and 320 CSS pixels. Preserve focus rings, names, pressed state and summary. At [Seashell Mosaic](../seashell-mosaic/index.html), each tile has symbol and aria-label; color and position should remain distinguishable. [Souvenir Islands](../souvenir-islands/index.html) is a decorative chart; collectible buttons and count convey state independently of fill. Use reduced motion, zoom and keyboard. Validate computed styles where relevant. Historical neutral edition artwork remains in previous v0.1.0. Strict v0.2.0 contains no art/HTML; host-supplied semantic markup and cleared art must be reviewed separately. Verify original source and actual installed native consumer separately.

## Change checklist

Document old/new token values and panel scope, verify fixture behavior, update token metadata if actual properties change. Run contract, browser, example and archive gates; report actual limits rather than unqualified accessibility or performance claims.

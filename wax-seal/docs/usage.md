# Wax Seal: usage

Design an original decorative wax seal with a short monogram, shape and color; no official symbol.

## Quick walkthrough

Switch to a square decorative seal and enter the ABC monogram.

1. Set `#shape` to `Square`.
2. Set `#mono` to `ABC`.

The sample should display **SQUARE SEAL** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Switch to Square: rect exists, circle absent; edit ABC: text node is ABC. Change color, inspect fill; return Circle to restore geometry.

Model: Native shape/color/monogram fields redraw local SVG with circle or rounded rectangle; monogram set through textContent.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `SQUARE SEAL`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export, official emblem, or actual document seal.

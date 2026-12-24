# Executable examples

Serve the checkout over local HTTP, navigate to a component's examples folder and press Run sample. The iframe loads the real component; the example fetches its sibling scenario.json, checks its same-origin document, triggers the listed action(s) and compares exact text to an expected value.

Scenario schema:
- component/title/description identify the case;
- actions are {kind: "click", selector: "…"} or {kind: "value", selector: "…", value: "…"};
- expected is {selector: "…", text: "…"}.

Use native DOM values for selects, ranges and color fields. Examples do not accept arbitrary remote selectors or upload data. Reload the panel before repeating. Source examples are developer aids and should not be embedded from an untrusted origin. Type declarations document the fixture shape.

The gallery browser tests and component interaction suites exercise more states than a single example. The example suite checks every sample at three widths.

## Three representative fixtures

- [Island Postcard Album](../island-postcard-album/examples/index.html): select Lantern Festival, first position, Move, switch to strip; assert 5/5 UNIQUE · STRIP.
- [Citrus Crates](../citrus-crates/examples/index.html): set tokens twelve; expect 2 CRATES · 0 FREE SLOTS.
- [Deck Bunting](../deck-bunting/examples/index.html): set count nine and first color; expect 9 PENNANTS.
- [Seashell Mosaic](../seashell-mosaic/examples/index.html): activate Tile 1 empty, mirror enabled; report 2/16 TILES.

Fixtures are not recordings or screenshots. The embedding harness uses the actual same-origin document, finds real native controls and dispatches both input and change with modified values. It compares real rendered text. Run a sample from fresh state, then Reload. Browser tests validate additional interaction boundaries, not merely fixture completion. If a component depends on dynamic accessible labels, refresh when a filtered/re-rendered button disappears rather than targeting stale nodes.

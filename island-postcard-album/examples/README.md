# Island Postcard Album: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `island-postcard-album/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Move Lantern Festival to the first folio and switch to strip layout; all five postcard identities remain unique.

Expected: `5/5 UNIQUE · STRIP` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Lantern Festival, Move to zero-based position 0; first print becomes Lantern Festival. Save caption Golden lanterns, bookmark Festival journal. Switch to strip, bookmark Strip copy, restore Festival journal (grid), undo restores strip. Blank caption or bookmark must not change model.

Five named buttons use aria-pressed and restore focus after redraw; position is zero-based in select but displayed as numbered folio. Undo disabled when history empty. Restore enabled only when bookmarks exist; selection and bookmark store themselves are not undone.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or persistence; reload resets album, bookmarks and history.

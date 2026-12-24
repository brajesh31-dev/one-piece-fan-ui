# Songbook Playlist: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `songbook-playlist/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Move the fictional title Harbor Waltz to the first slot; four titles remain.

Expected: `4 SONGS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Choose Harbor Waltz and first position then Move; title becomes first. Export array starts Harbor Waltz. Move another title to last; still 4.

Native selects, numbered text ordering and explicit action. Titles only, no audio or lyrics and no audio controls.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. songbook.json array of title strings.

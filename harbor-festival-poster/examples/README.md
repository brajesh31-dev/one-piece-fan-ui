# Harbor Festival Poster: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `harbor-festival-poster/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Edit the poster headline and switch to Night theme.

Expected: `Lantern Night` at `#title-out`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Change title Lantern Night theme Night; title-out and data-theme match. Clear title: INCOMPLETE; restore date/title: POSTER READY.

Native inputs and select, visible readiness independent of theme. No event submission and no print/export feature.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or external event.

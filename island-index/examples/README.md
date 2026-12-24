# Island Index: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `island-index/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Sort by count and search snow; only Snowy Harbor remains.

Expected: `1 ISLANDS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Sort by count: Orange Orchard first with 5. Search snow: Snowy Harbor only; search nonsense yields zero; clear text and switch alphabetical to restore ordered all four.

Native select and text field. Summary counts visible records, not collection cards. Sort only affects presentation.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No navigation, editing or export.

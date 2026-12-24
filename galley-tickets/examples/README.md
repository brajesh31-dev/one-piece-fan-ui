# Galley Tickets: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `galley-tickets/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Insert a priority Fruit ticket and serve the front, leaving one waiting.

Expected: `1 WAITING` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add default ticket, select Fruit and First, add: Fruit appears front. Serve then Undo restores Fruit. Empty queue disables Serve; no history disables Undo.

Native controls; priority affects insertion only, not existing tickets. Duplicate dishes represent distinct numbered tickets.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No order submission, payment or export.

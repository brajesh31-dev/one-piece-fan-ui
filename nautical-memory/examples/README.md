# Nautical Memory: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `nautical-memory/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Reveal the fixed matching Shell pair and verify one completed attempt.

Expected: `1/4 PAIRS · 1 MOVES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Activate Card 1 and Card 6: Shell pair 1/4, one move. Try mismatch and next pair, observe move increment. Restart resets same fixed deck.

Named Card button reveals motif in aria-label when visible; matched disabled. Focus restoration may fail on now-disabled matched button; Tab onward. No randomization or timing claim.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export or audio.

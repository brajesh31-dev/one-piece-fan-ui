# Chore Rota: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/INSTALLATION.md)), then open `chore-rota/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Place the first fictional chore and Robin in a separate time slot.

Expected: `2/3 SLOTS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/one-piece-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Assign initial slot, select Midday without changing member: conflict. Select Robin, Add, now 2/3 slots. Clear Morning: frees slot and original member.

Native selectors; visible conflict and count; dynamic Clear names by slot. No calendar integration or scheduling external tasks.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No export, notification or personnel records.

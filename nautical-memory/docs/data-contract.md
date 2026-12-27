# Nautical Memory: data and state

Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count.

Initial summary: **0/4 PAIRS · 0 MOVES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#restart` (button, Restart game)

## Application outputs

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 PAIRS · 1 MOVES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Fixed eight-title toy deck, not random. Repeated click on one already open card ignored, nonmatching pair stays revealed until next enabled activation clears old pair. Correct pairs disabled; move count increments on completed pair attempt only. Render focuses clicked replacement but a newly disabled matched button may reject focus. Restart fixed deck and clears counters. No real testing, score records, or export.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Fixed eight-item deck with four duplicate motifs, temporary open index list, matched Set, attempt count. Each second distinct open adds move; matched cards disabled. A subsequent turn clears mismatch.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 PAIRS · 0 MOVES |
| Example target | `#summary` |
| Example expected text | 1/4 PAIRS · 1 MOVES |

No export or audio. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

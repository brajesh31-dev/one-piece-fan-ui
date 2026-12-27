# Seashell Mosaic: data and state

Create a 4×4 original shell mosaic with optional mirror pairing and undo.

Initial summary: **0/16 TILES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#tile` (select, Tile); options: Cream shell, Blue shell, Gold shell, Empty
- `#mirror` (input, unlabeled visual button)
- `#undo` (button, Undo tile)

## Application outputs

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/16 TILES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Native palette indices0–3 assigned on tile click. Mirror enabled writes horizontally reflected column in same four-column row; changing flag/selector alone does not retroactively change existing pattern. Each click pushes snapshot even no-op; Undo restores board only, selected palette/mirror unchanged. Counts nonzero, including cream, not number of clicks. Rebuilt clicked tile explicitly receives focus. Purely local ornament, no material or craft advice.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

16-entry numeric array, zero empty. Each tile activation snapshots previous array; optional mirror maps horizontal counterpart within same four-wide row. Undo restores popped snapshot.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/16 TILES |
| Example target | `#summary` |
| Example expected text | 2/16 TILES |

No export, persistence or physical mosaic fabrication. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

# Deck Bunting: data and state

Design decorative pennants for a fictional celebration, adjusting count and alternating colors.

Initial summary: **6 PENNANTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Pennants)
- `#first` (input, First color)
- `#second` (input, Second color)

## Application outputs

- `#summary` (span)
- `#bunting` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `9 PENNANTS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Renderer draws one fixed decorative curved path plus n triangles; count refers to polygons only, not background path. Alternating even/odd fills read first/second native colors separately; equal selected colors are allowed. Position and sinusoidal sag are toy schematic coordinates, no actual deck, sailing, rigging, physical dimensions, material handling or construction guidance. No export.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

SVG string path and N polygons recalculated from count, alternating two native color values. Positions vary by sine curve; visual only.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 6 PENNANTS |
| Example target | `#summary` |
| Example expected text | 9 PENNANTS |

No export or physical construction. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

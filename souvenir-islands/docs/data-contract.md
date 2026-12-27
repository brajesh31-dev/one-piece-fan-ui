# Souvenir Islands: data and state

Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map.

Initial summary: **0/4 COLLECTED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#clear` (button, Clear collection)

## Application outputs

- `#summary` (span)
- `#chart` (svg)
- `#islands` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 COLLECTED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Four fixed decorative imaginary place indices toggled in Set; collection count distinct selected, not sequence or distance. Clear empties Set. SVG redraw highlights selected ellipses and static text labels; native buttons rebuilt and clicked replacement focused. No real geography, navigation, map service, itinerary, traveling or souvenir purchase.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Four fixed fictional coordinate triples and a selected Set of indices. SVG ellipse color switches between cream/gold; buttons use aria-pressed. Clear empties set.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 COLLECTED |
| Example target | `#summary` |
| Example expected text | 1/4 COLLECTED |

No real map, route, navigation or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

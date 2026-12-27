# Scrapbook Packing: data and state

Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook.

Initial summary: **0/5 PACKED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#pack` (button, Pack all)
- `#clear` (button, Clear packing)

## Application outputs

- `#summary` (span)
- `#meter` (progress)
- `#list` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5/5 PACKED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Fixed five label-wrapped native checkboxes created once, not rebuilt during updates. Pack all and Clear set checked states then recalculate meter/count. Each individual change likewise updates the same controls. Repeating Pack all is idempotent. Fictional stationery checklist, not real packing, sailing, travel or procurement advice. No file/export.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Five fixed named checkbox labels for stationery; DOM checked flags form model, meter and summary count chosen items. Pack all and Clear are explicit.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/5 PACKED |
| Example target | `#summary` |
| Example expected text | 5/5 PACKED |

No export or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

# Pantry Shelf: data and state

Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only.

Initial summary: **0 LABELLED ITEMS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#name` (input, Item label)
- `#shelf` (select, Shelf); options: Upper, Middle, Lower
- `#count` (input, Count)
- `#add` (button, Add label)

## Application outputs

- `#summary` (span)
- `#pantry` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 LABELLED ITEMS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of name/shelf/count, trimmed nonempty case-insensitive names unique regardless shelf, integer count 1–50. Total sums counts, removal entire label.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 LABELLED ITEMS |
| Example target | `#summary` |
| Example expected text | 2 LABELLED ITEMS |

No export or warehouse/food logistics. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Trimmed unique name case-insensitive across all shelves, integer count1–50; invalid duplicate rejected without mutation, accepted Add may leave previous error status. Remove deletes full record not one unit. Summary total counts quantities, not labels. No actual inventory or food handling. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

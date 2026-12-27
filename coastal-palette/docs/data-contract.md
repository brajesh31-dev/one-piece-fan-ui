# Coastal Palette: data and state

Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and copy a local hex list.

Initial summary: **4 SWATCHES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#slot` (select, Swatch); options: 1, 2, 3, 4
- `#color` (input, New color)
- `#set` (button, Set swatch)
- `#swap` (button, Swap with next)

## Application outputs

- `#summary` (span)
- `#swatches` (div)
- `#hex` (div)
- `#status` (p, role=status)

The executable example expects `#hex` to become `#b44b3b · #008877 · #dca53e · #fff8e4`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four ordered hex strings. Set replaces selected slot with chosen native color; Swap exchanges that index with next; final slot disables Swap.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 SWATCHES |
| Example target | `#hex` |
| Example expected text | #b44b3b · #008877 · #dca53e · #fff8e4 |

No download or external clipboard call. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Four fixed initial swatches. Slot select zero-based, visible 1–4. Selecting slot never synchronizes independent color input. Set writes draft color, Swap exchanges selected and next while selection/color input stays unchanged, disabled last slot. No undo/export/material or contrast certification. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

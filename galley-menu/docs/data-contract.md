# Galley Menu: data and state

Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice.

Initial summary: **0 MENU CARDS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#clear` (button, Clear menu)
- `#export` (button, Export menu)

## Application outputs

- `#summary` (span)
- `#menu` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 MENU CARDS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Five fixed fictional dish names, Set tracks selected in insertion order. Toggle and Clear update count; export requires at least one.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 MENU CARDS |
| Example target | `#summary` |
| Example expected text | 2 MENU CARDS |

galley-menu.json array of selected strings, no nutrition data. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Fixed five cards toggle Set. Clear resets. Export disabled empty; local array current insertion order (unselect/reselect puts last). No real orders/food/dietary recommendations; no new fixture download. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

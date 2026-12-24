# Galley Tickets: data and state

Manage sample galley order tickets, with priority insertion, first ticket completion and undo.

Initial summary: **0 WAITING**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#dish` (select, Imaginary order); options: Tea, Fruit, Toast
- `#first` (input, unlabeled visual button)
- `#add` (button, Add ticket)
- `#serve` (button, Complete first)
- `#undo` (button, Undo completion)

## Application outputs

- `#summary` (span)
- `#tickets` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 WAITING`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Queue of id/name objects, monotonically increasing ID. Add pushes or unshifts depending priority checkbox. Serve shifts front into history, Undo unshifts last served.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 WAITING |
| Example target | `#summary` |
| Example expected text | 1 WAITING |

No order submission, payment or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

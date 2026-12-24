# Chore Rota: data and state

Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot.

Initial summary: **0/3 SLOTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#slot` (select, Slot); options: Morning, Midday, Afternoon
- `#member` (select, Member); options: Nami, Robin, Chopper
- `#chore` (select, Chore); options: Postcards, Tea tray, Songbook
- `#add` (button, Schedule chore)

## Application outputs

- `#summary` (span)
- `#rota` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/3 SLOTS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Object keys Morning/Midday/Afternoon; each slot has member/chore; duplicate occupied slot or repeated member rejected. Clear removes key.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/3 SLOTS |
| Example target | `#summary` |
| Example expected text | 2/3 SLOTS |

No export, notification or personnel records. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

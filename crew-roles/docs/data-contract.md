# Crew Roles: data and state

Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation.

Initial summary: **0 ASSIGNED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#member` (select, Member); options: Luffy, Nami, Sanji, Usopp
- `#role` (select, Role); options: Postcard editor, Galley card keeper, Songbook keeper, Festival decorator
- `#assign` (button, Assign role)

## Application outputs

- `#summary` (span)
- `#roles` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 ASSIGNED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Object maps member to role; no role shared by different members. Assign existing member to free role replaces their association. Remove deletes member key.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 ASSIGNED |
| Example target | `#summary` |
| Example expected text | 2 ASSIGNED |

No external crew or personnel records. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

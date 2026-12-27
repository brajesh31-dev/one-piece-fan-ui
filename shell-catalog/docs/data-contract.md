# Shell Catalog: data and state

Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog.

Initial summary: **0 SHELLS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#name` (input, Sample shell)
- `#color` (select, Color); options: Cream, Rose, Blue
- `#add` (button, Add shell)
- `#export` (button, Export shells)

## Application outputs

- `#summary` (span)
- `#shells` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 SHELLS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of name/color pairs; trims names, rejects blank or case-insensitive existing names; removing rows by captured index regenerates remaining handlers.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 SHELLS |
| Example target | `#summary` |
| Example expected text | 1 SHELLS |

shell-catalog.json array of {name,color}; no specimen or location data. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Trim nonempty name, case-insensitive uniqueness regardless color. Reject invalid/duplicate without mutation. Remove exact row; accepted Add leaves input and previous error status. Explicit Export enabled only nonempty writes local array name/color; no actual classification/export performed. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

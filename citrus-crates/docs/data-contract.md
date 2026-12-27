# Citrus Crates: data and state

Adjust imaginary crate capacities and count filled crates and spare slots.

Initial summary: **3 CRATES · 1 FREE SLOTS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#tokens` (input, Citrus tokens)
- `#capacity` (input, Slots per crate)

## Application outputs

- `#summary` (span)
- `#crates` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 CRATES · 0 FREE SLOTS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Tokens integer 0–120, capacity integer 1–12. Count ceil(tokens/capacity); free slots count×capacity−tokens. Bars use percentage of each crate.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 3 CRATES · 1 FREE SLOTS |
| Example target | `#summary` |
| Example expected text | 2 CRATES · 0 FREE SLOTS |

No export, physical storage or capacity recommendation. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Tokens integer 0–120, capacity1–12. Blank token explicitly invalid, invalid clears cards. Explicit zero valid zero crates and zero free slots. Valid count ceiling division and free slots derived. Fictional sticker/token packing, not actual food transport/storage. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

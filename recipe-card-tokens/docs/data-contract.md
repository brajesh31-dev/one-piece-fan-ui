# Recipe Card Tokens: data and state

Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance.

Initial summary: **10 STICKERS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#sets` (input, Card sets)
- `#citrus` (input, Citrus stickers per set)
- `#tea` (input, Tea stickers per set)

## Application outputs

- `#summary` (span)
- `#tokens` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `15 STICKERS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three numeric fields: sets integer 1–20; citrus and tea stickers per set integer 0–12. Multiply each by sets and sum; invalid values clear preview.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 10 STICKERS |
| Example target | `#summary` |
| Example expected text | 15 STICKERS |

No export, recipe or dietary guidance. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

DOM numeric input order sets/citrus/tea. All nonnegative integers, sets1–20, sticker counts<=12; blank NaN invalid clears cards, category zero valid with cards. No actual recipes, dietary guidance or food prep. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

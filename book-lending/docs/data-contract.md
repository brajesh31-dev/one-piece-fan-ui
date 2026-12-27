# Book Lending: data and state

Lend fictional library titles to imaginary crew members, mark returns, and report available copies.

Initial summary: **3 AVAILABLE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#book` (select, Book); options: Island poems, Ocean sketches, Galley stories
- `#person` (select, Borrower); options: existing source presets (consumer supplies neutral fictional labels)
- `#lend` (button, Lend title)

## Application outputs

- `#summary` (span)
- `#books` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 AVAILABLE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Private fixed title keys hold null or current selected borrower label. Lend rejects when chosen title already has value; same borrower may hold multiple title keys (no per-person cap). Return clears title; status from failed attempt can stay visible after successful return/lend. Borrower labels are host-owned original HTML, not generic JS. Supply neutral fictional options in code-only host; no actual borrowing, records or library account.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Fixed map of three fictional book names to null/borrower. Lend rejects already borrowed title. Return resets to null.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 3 AVAILABLE |
| Example target | `#summary` |
| Example expected text | 2 AVAILABLE |

No export or personal data storage. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

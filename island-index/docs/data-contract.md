# Island Index: data and state

Sort fictional postcard groups by island name or collection size, with a live search.

Initial summary: **4 ISLANDS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#sort` (select, Sort); options: Island name, Collection size
- `#search` (input, Filter)

## Application outputs

- `#summary` (span)
- `#index` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 ISLANDS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Fixed name/count tuples; search lowercases and matches substring, then sorts alphabetically or descending count. No trimming is implemented.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 ISLANDS |
| Example target | `#summary` |
| Example expected text | 1 ISLANDS |

No navigation, editing or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Search lowercases but no trimming; matches invented title only, not collection count. Sort by locale title or descending numeric count; zero matches valid filter, source unchanged. No actual geography/navigation. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

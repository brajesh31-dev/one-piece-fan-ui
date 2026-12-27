# Photo Journal: data and state

Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive.

Initial summary: **0/0 ENTRIES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#date` (input, Date)
- `#caption` (textarea, Caption)
- `#cat` (select, Category); options: Harbor, Market, Garden
- `#add` (button, Save entry)
- `#search` (input, Search captions)
- `#export` (button, Export journal)

## Application outputs

- `#summary` (span)
- `#journal` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `0/1 ENTRIES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Add requires date and trimmed caption, appends {date,caption,cat}, clears only caption on success. Duplicate entries allowed; search matches caption lowercase substring, no trim/category/date matching. Removal by object identity. Visible/total count; export all entries in insertion order, including filtered-out items, disabled only when dataset empty. Failed status can remain after success/removal. No actual photo input or personal journal, no export executed.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Array of date/caption/category. Add requires nonempty date and trimmed caption; successful Add clears input. Search lowercased substring only changes visible rows. Remove selected entry.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/0 ENTRIES |
| Example target | `#summary` |
| Example expected text | 0/1 ENTRIES |

photo-journal.json array {date,caption,cat}, avoid personal information. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

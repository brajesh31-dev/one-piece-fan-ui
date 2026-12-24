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

## State transitions and invariants

Array of date/caption/category. Add requires nonempty date and trimmed caption; successful Add clears input. Search lowercased substring only changes visible rows. Remove selected entry.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/0 ENTRIES |
| Example target | `#summary` |
| Example expected text | 0/1 ENTRIES |

photo-journal.json array {date,caption,cat}, avoid personal information. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

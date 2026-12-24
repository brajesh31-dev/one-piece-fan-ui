# Island Postcard Album: data and state

Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits.

Initial summary: **5/5 UNIQUE · GRID**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#position` (select, Move selected postcard to); options: Slot 1, Slot 2, Slot 3, Slot 4, Slot 5
- `#move` (button, Move postcard)
- `#caption` (input, Caption)
- `#save-caption` (button, Save caption)
- `#layout` (select, Album format); options: Grid, Strip
- `#bookmark-name` (input, Bookmark name)
- `#bookmark` (button, Bookmark album)
- `#bookmarks` (select, Saved bookmarks)
- `#restore` (button, Restore bookmark)
- `#undo` (button, Undo edit)

## Application outputs

- `#summary` (span)
- `#gallery` (div)
- `#album` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5/5 UNIQUE · STRIP`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Five immutable postcard IDs, order is a permutation, caption array indexed by ID, layout grid/strip. Selection changes active control values but not album state. Move, accepted caption, layout and restore save deep copies in history. Bookmark map stores copies by trimmed name and same-name save overwrites.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 5/5 UNIQUE · GRID |
| Example target | `#summary` |
| Example expected text | 5/5 UNIQUE · STRIP |

No export or persistence; reload resets album, bookmarks and history. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

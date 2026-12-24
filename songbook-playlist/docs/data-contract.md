# Songbook Playlist: data and state

Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio.

Initial summary: **4 SONGS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#song` (select, Song); options: Morning Tide, Paper Moon, Orchard Bells, Harbor Waltz
- `#slot` (select, New slot); options: 1, 2, 3, 4
- `#move` (button, Move song)
- `#export` (button, Export list)

## Application outputs

- `#summary` (span)
- `#songs` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `4 SONGS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of four fictional titles; move removes selected title then inserts at selected position. Selection alone doesn't mutate sequence.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 SONGS |
| Example target | `#summary` |
| Example expected text | 4 SONGS |

songbook.json array of title strings. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

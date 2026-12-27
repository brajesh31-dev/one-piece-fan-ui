# Postcard Rack: data and state

Filter an imaginary rack of collected postcards by scene and saved favorites.

Initial summary: **4 POSTCARDS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#scene` (select, Scene); options: All, Harbor, Garden, Winter
- `#favorites` (input, unlabeled visual button)

## Application outputs

- `#summary` (span)
- `#rack` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 POSTCARDS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four immutable cards: Blue Harbor, Orange Garden, Snow Lantern, Sail Market with scene labels. Separate Set stores favorites; scene and favorites-only conjunctively filter rendered rows.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 POSTCARDS |
| Example target | `#summary` |
| Example expected text | 1 POSTCARDS |

No export; favorites are session-local. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Favorites Set persists independently of scene filter; favorite-only flag remains when category changes. Unsave while favorite-only can remove focused button. Zero visible rows valid. No export or real travel. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

# Tea Tray: data and state

Arrange up to six fictional tea cups on an illustrated tray and clear individual positions.

Initial summary: **2/6 CUPS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#cup` (select, Cup decoration); options: Ocean blue, Vermilion, Gold, Empty
- `#clear` (button, Clear tray)

## Application outputs

- `#summary` (span)
- `#tray` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `3/6 CUPS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Six slots start blue, empty, empty, red, empty, empty. Applying selected cup color replaces targeted slot; empty choice clears one. Clear all empties every slot.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 2/6 CUPS |
| Example target | `#summary` |
| Example expected text | 3/6 CUPS |

No export or actual beverage order. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Six decorative slots initial blue first/red fourth. Click writes chosen cup style or Empty, overwrite occupied does not increment count, duplicate colors allowed. Clear resets all, no actual beverage prep or service. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

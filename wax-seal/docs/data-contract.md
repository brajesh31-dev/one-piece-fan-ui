# Wax Seal: data and state

Design an original decorative wax seal with a short monogram, shape and color; no official symbol.

Initial summary: **CIRCLE SEAL**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#mono` (input, Monogram)
- `#shape` (select, Shape); options: Circle, Square
- `#color` (input, Wax color)

## Application outputs

- `#summary` (span)
- `#seal` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `SQUARE SEAL`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Native shape/color/monogram fields redraw local SVG with circle or rounded rectangle; monogram set through textContent.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | CIRCLE SEAL |
| Example target | `#summary` |
| Example expected text | SQUARE SEAL |

No export, official emblem, or actual document seal. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

## Additional native edge contract

Shape Circle/Square selects SVG circle or rounded rect. Monogram raw literal text, no uppercase conversion or nonempty validation. Color updates fill only. No official seal/credential, physical wax procedure or export. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records expected transitions from fresh source; hosted validation pending. Existing runtime/fixtures unchanged.

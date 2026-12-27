# Sail Swatch: data and state

Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice.

Initial summary: **STRIPE SWATCH**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#a` (input, Color A)
- `#b` (input, Color B)
- `#motif` (select, Motif); options: Stripe, Check, Dots

## Application outputs

- `#summary` (span)
- `#fabric` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `CHECK SWATCH`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Native color pair and motif choose among specific CSS gradient styles. Stripe, Check and Dots only change background styling; summary reports motif but not colors or exact CSS rendering. Equal color choices remain valid. CSS pixel patterns are decorative only, not sail construction, material strength, seam size, physical fabrication or nautical guidance. No export.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Two native colors and motif Stripe/Check/Dot produce CSS background from repeating-linear, repeating-conic or radial gradient. Summary reflects motif.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | STRIPE SWATCH |
| Example target | `#summary` |
| Example expected text | CHECK SWATCH |

No image export or real navigation. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

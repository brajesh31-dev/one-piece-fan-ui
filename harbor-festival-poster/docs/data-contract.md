# Harbor Festival Poster: data and state

Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission.

Initial summary: **POSTER READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Title)
- `#sub` (input, Subtitle)
- `#date` (input, Date)
- `#theme` (select, Theme); options: Day, Night

## Application outputs

- `#summary` (span)
- `#poster` (div)
- `#title-out` (h3)
- `#sub-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

The executable example expects `#title-out` to become `Lantern Night`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Title/subtitle/date mirrored verbatim, readiness only nonempty trimmed title and native date value, subtitle may be empty. Date output native ISO text, no timezone conversion. Theme data attribute separate from readiness. POSTER READY does not mean printed, published, sent, real event or booking; no file generation or export.

The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived additional checks without replacing the original existing scenario. Browser execution is separate.

## State transitions and invariants

Text title/subtitle/date directly reflected via textContent, theme sets poster data-theme. Ready only trimmed title and nonempty date.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | POSTER READY |
| Example target | `#title-out` |
| Example expected text | Lantern Night |

No export or external event. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.

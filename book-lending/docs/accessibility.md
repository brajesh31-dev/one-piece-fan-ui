# Book Lending: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#book` (select, Book); options: Island poems, Ocean sketches, Galley stories
- `#person` (select, Borrower); options: existing source presets (consumer supplies neutral fictional labels)
- `#lend` (button, Lend title)

## Feedback to verify

- `#summary` (span)
- `#books` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 AVAILABLE. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native title/person selection, named Return created only when loaned. Availability count not a lending service.

Try the actual sequence: Lend Island poems, repeat (2 available). Return Island poems: 3 available. Lend another title and inspect displayed borrower. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Return buttons identify title; generated rows replaced after lending/return without explicit focus restoration. Retain text availability and inspect stale error status.

Static inspection does not establish current browser or assistive-technology results.
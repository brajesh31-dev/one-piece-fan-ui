# Deck Bunting: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#count` (input, Pennants)
- `#first` (input, First color)
- `#second` (input, Second color)

## Feedback to verify

- `#summary` (span)
- `#bunting` (svg)
- `#status` (p, role=status)

In the sample, `#summary` must expose 9 PENNANTS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native inputs; visible summary count independent of decoration. Browser numeric constraints should be respected; no explicit validation beyond supplied input bounds.

Try the actual sequence: Set count 9; nine polygons. Set first #ffcc00; polygon one fill reflects color. Change second to inspect alternation. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Native color/range inputs persist while static SVG nodes rebuild. Text pennant count independent of alternating colors, verify chosen field values.

Static inspection does not establish current browser or assistive-technology results.
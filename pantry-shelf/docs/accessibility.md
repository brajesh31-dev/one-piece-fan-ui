# Pantry Shelf: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#name` (input, Item label)
- `#shelf` (select, Shelf); options: Upper, Middle, Lower
- `#count` (input, Count)
- `#add` (button, Add label)

## Feedback to verify

- `#summary` (span)
- `#pantry` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 LABELLED ITEMS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native number and select; shelf columns display labels and explicit Remove buttons. Count reflects units not number of rows.

Try the actual sequence: Add Tea (2), duplicate reject. Add a new label to Lower, remove Tea; only new label count remains. Blank name, zero or fraction count rejected. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

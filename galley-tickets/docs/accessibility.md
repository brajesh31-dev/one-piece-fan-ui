# Galley Tickets: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#dish` (select, Imaginary order); options: Tea, Fruit, Toast
- `#first` (input, unlabeled visual button)
- `#add` (button, Add ticket)
- `#serve` (button, Complete first)
- `#undo` (button, Undo completion)

## Feedback to verify

- `#summary` (span)
- `#tickets` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1 WAITING. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native controls; priority affects insertion only, not existing tickets. Duplicate dishes represent distinct numbered tickets.

Try the actual sequence: Add default ticket, select Fruit and First, add: Fruit appears front. Serve then Undo restores Fruit. Empty queue disables Serve; no history disables Undo. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

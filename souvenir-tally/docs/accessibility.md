# Souvenir Tally: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#item` (select, Souvenir); options: Paper charm, Shell card, Cloth pennant
- `#add` (button, Add one)
- `#remove` (button, Remove one)

## Feedback to verify

- `#summary` (span)
- `#items` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 4 SOUVENIRS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native select and buttons with textual counts; check disabled state as well as total. No upper limit is coded; do not imply real inventory limits.

Try the actual sequence: Choose Cloth pennant: Remove disabled. Add once, total 4; remove back to total 3 and disabled. Selecting Paper charm changes target without changing count. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

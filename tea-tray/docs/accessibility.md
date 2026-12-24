# Tea Tray: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#cup` (select, Cup decoration); options: Ocean blue, Vermilion, Gold, Empty
- `#clear` (button, Clear tray)

## Feedback to verify

- `#summary` (span)
- `#tray` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 3/6 CUPS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Generated buttons labeled by position and color, focus restored after redraw. Select cup does not mutate tray until slot activation.

Try the actual sequence: Activate slot 2 (default blue), count 3/6. Select Empty and activate slot 1, count 2/6. Clear all gives 0/6. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

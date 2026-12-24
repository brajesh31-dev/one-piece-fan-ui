# Galley Menu: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#clear` (button, Clear menu)
- `#export` (button, Export menu)

## Feedback to verify

- `#summary` (span)
- `#menu` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 MENU CARDS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named native buttons with aria-pressed; redraw does not explicitly preserve focus. Use Tab to navigate and inspect pressed state. This is not a food service.

Try the actual sequence: Select Citrus plate, Tea tray; export array in that order. Toggle Citrus off, count one. Clear count zero and disabled export. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

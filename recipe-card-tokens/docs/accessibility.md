# Recipe Card Tokens: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#sets` (input, Card sets)
- `#citrus` (input, Citrus stickers per set)
- `#tea` (input, Tea stickers per set)

## Feedback to verify

- `#summary` (span)
- `#tokens` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 15 STICKERS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native numeric controls, output visible; invalid and zero distinct. Decorative paper tokens, not recipe scaling for consumption.

Try the actual sequence: Initial 10 stickers; sets 3 => 15. Enter 0 sets then INVALID; restore 2 and set zero stickers per category (valid, zero total). Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

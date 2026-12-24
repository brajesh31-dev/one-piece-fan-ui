# Citrus Crates: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#tokens` (input, Citrus tokens)
- `#capacity` (input, Slots per crate)

## Feedback to verify

- `#summary` (span)
- `#crates` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 CRATES · 0 FREE SLOTS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native number inputs and textual summary. Distinguish invalid from zero. Bars decorative, not actual stock.

Try the actual sequence: Initial 17/6 gives 3 crates, 1 free. Change tokens to 12: 2 and 0. Capacity zero or blank tokens: INVALID and empty cards. Zero valid tokens yields zero crates. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

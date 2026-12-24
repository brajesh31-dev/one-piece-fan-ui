# Coastal Palette: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#slot` (select, Swatch); options: 1, 2, 3, 4
- `#color` (input, New color)
- `#set` (button, Set swatch)
- `#swap` (button, Swap with next)

## Feedback to verify

- `#summary` (span)
- `#swatches` (div)
- `#hex` (div)
- `#status` (p, role=status)

In the sample, `#hex` must expose #b44b3b · #008877 · #dca53e · #fff8e4. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native select/color controls; visible hex strings express colors beyond swatch. No actual copy button despite hex readout; manual text selection only.

Try the actual sequence: Set first to #008877 then Swap: #b44b3b · #008877 · #dca53e · #fff8e4. Choose final slot: Swap disabled. Switch back; selecting alone preserves strings. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

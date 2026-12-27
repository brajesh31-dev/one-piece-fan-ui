# Sail Swatch: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#a` (input, Color A)
- `#b` (input, Color B)
- `#motif` (select, Motif); options: Stripe, Check, Dots

## Feedback to verify

- `#summary` (span)
- `#fabric` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose CHECK SWATCH. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native color and select inputs; visual effect not a functional sail or design calculation. No separate border editing in model.

Try the actual sequence: Select Check then first color #ffcc00: summary CHECK SWATCH and style uses rgb(255,204,0). Switch motif and inspect preview. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Read motif text and native selected colors; chosen colors may make patterns hard to distinguish. Native fields persist, review real contrast without claiming certification.

Static inspection does not establish current browser or assistive-technology results.
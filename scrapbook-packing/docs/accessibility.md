# Scrapbook Packing: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#pack` (button, Pack all)
- `#clear` (button, Clear packing)

## Feedback to verify

- `#summary` (span)
- `#meter` (progress)
- `#list` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 5/5 PACKED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Wrapping native labels allow Space and click; text meter supplements progress. No packing plan for real travel.

Try the actual sequence: Check Ribbon: 1/5. Pack all: 5/5. Uncheck one then Clear: 0/5. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Label-wrapped checkboxes persist across individual or bulk updates, with native keyboard and progress value/count. No implicit focus restoration needed for unchanged nodes.

Static inspection does not establish current browser or assistive-technology results.
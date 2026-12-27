# Souvenir Islands: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#clear` (button, Clear collection)

## Feedback to verify

- `#summary` (span)
- `#chart` (svg)
- `#islands` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 COLLECTED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Buttons named Meadow/Orchard/Lantern/Snow; pressed state and count convey selection separately from color. Focus restored after toggle.

Try the actual sequence: Select Meadow: 1/4, first ellipse gold #dca53e. Select more, toggle Meadow off, Clear: 0/4. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Native toggles expose aria-pressed, actual collection count and static descriptive chart. Explicit clicked replacement focus; clear retains button and resets count. No real map.

Static inspection does not establish current browser or assistive-technology results.
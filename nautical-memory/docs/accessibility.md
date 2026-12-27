# Nautical Memory: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#restart` (button, Restart game)

## Feedback to verify

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 PAIRS · 1 MOVES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named Card button reveals motif in aria-label when visible; matched disabled. Focus restoration may fail on now-disabled matched button; Tab onward. No randomization or timing claim.

Try the actual sequence: Activate Card 1 and Card 6: Shell pair 1/4, one move. Try mismatch and next pair, observe move increment. Restart resets same fixed deck. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Native buttons expose current revealed card names, matched disabled. Newly matched button may not accept focus; test next Tab after redraw and fixed Reset.

Static inspection does not establish current browser or assistive-technology results.
# Seashell Mosaic: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#tile` (select, Tile); options: Cream shell, Blue shell, Gold shell, Empty
- `#mirror` (input, unlabeled visual button)
- `#undo` (button, Undo tile)

## Feedback to verify

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2/16 TILES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Generated button names include position/token, focus restored after activation. Undo disabled when empty history. Mirror only affects future placements.

Try the actual sequence: With mirror checked click Tile 1 empty: two filled cream tiles (1 and 4). Undo empties both. Disable mirror, choose another token and fill one; Undo one change. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Tile N shade accessible name and data-tile; explicit focus of clicked replacement after paint, not separate Undo. Mirror state affects future clicks; inspect names and count.

Static inspection does not establish current browser or assistive-technology results.
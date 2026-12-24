# Island Postcard Album: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#position` (select, Move selected postcard to); options: Slot 1, Slot 2, Slot 3, Slot 4, Slot 5
- `#move` (button, Move postcard)
- `#caption` (input, Caption)
- `#save-caption` (button, Save caption)
- `#layout` (select, Album format); options: Grid, Strip
- `#bookmark-name` (input, Bookmark name)
- `#bookmark` (button, Bookmark album)
- `#bookmarks` (select, Saved bookmarks)
- `#restore` (button, Restore bookmark)
- `#undo` (button, Undo edit)

## Feedback to verify

- `#summary` (span)
- `#gallery` (div)
- `#album` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 5/5 UNIQUE · STRIP. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Five named buttons use aria-pressed and restore focus after redraw; position is zero-based in select but displayed as numbered folio. Undo disabled when history empty. Restore enabled only when bookmarks exist; selection and bookmark store themselves are not undone.

Try the actual sequence: Select Lantern Festival, Move to zero-based position 0; first print becomes Lantern Festival. Save caption Golden lanterns, bookmark Festival journal. Switch to strip, bookmark Strip copy, restore Festival journal (grid), undo restores strip. Blank caption or bookmark must not change model. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.

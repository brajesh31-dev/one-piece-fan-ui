# Photo Journal: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#date` (input, Date)
- `#caption` (textarea, Caption)
- `#cat` (select, Category); options: Harbor, Market, Garden
- `#add` (button, Save entry)
- `#search` (input, Search captions)
- `#export` (button, Export journal)

## Feedback to verify

- `#summary` (span)
- `#journal` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 0/1 ENTRIES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native date and text fields, named Remove buttons and count visible/total. Filter may hide focused node; verify Tab. No images uploaded.

Try the actual sequence: Save Market postcards then search garden gives 0/1. Export still contains original entry; clear search then Remove. Blank caption rejected. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Remove caption labels may duplicate; use current row context and verify focus after redraw. Export remains enabled on filtered-empty unless underlying list empty; do not use real records.

Static inspection does not establish current browser or assistive-technology results.
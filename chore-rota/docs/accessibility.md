# Chore Rota: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#slot` (select, Slot); options: Morning, Midday, Afternoon
- `#member` (select, Member); options: existing source presets (consumer supplies neutral fictional labels)
- `#chore` (select, Chore); options: Postcards, Tea tray, Songbook
- `#add` (button, Schedule chore)

## Feedback to verify

- `#summary` (span)
- `#rota` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2/3 SLOTS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native selectors; visible conflict and count; dynamic Clear names by slot. No calendar integration or scheduling external tasks.

Try the actual sequence: Assign initial slot, select Midday without changing member: conflict. Select a different sample member, Add, now 2/3 slots. Clear Morning: frees slot and original member. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Clear actions named by fixed slot rather than personal names. Redraw replaces them; check where focus goes. Count is authoritative after cached error message.

Static inspection does not establish current browser or assistive-technology results.
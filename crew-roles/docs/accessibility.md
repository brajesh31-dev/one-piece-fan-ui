# Crew Roles: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#member` (select, Member); options: existing source presets (consumer supplies neutral fictional labels)
- `#role` (select, Role); options: Postcard editor, Galley card keeper, Songbook keeper, Festival decorator
- `#assign` (button, Assign role)

## Feedback to verify

- `#summary` (span)
- `#roles` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 ASSIGNED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named selects/buttons, conflict preserved. Dynamic rows recreate removal controls; check Tab after removal. Fictional creative roles only.

Try the actual sequence: Assign initially selected member then select a different sample member using same role: count remains one, conflict status. Choose Songbook keeper and assign, count two. Remove a different sample member to free role. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Dynamic Remove buttons rebuilt without explicit focus recovery; after duplicate rejection compare actual roster before interpreting status. Keep neutral accessible labels in consumer host.

Static inspection does not establish current browser or assistive-technology results.
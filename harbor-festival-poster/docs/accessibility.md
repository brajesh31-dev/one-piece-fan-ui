# Harbor Festival Poster: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#title` (input, Title)
- `#sub` (input, Subtitle)
- `#date` (input, Date)
- `#theme` (select, Theme); options: Day, Night

## Feedback to verify

- `#summary` (span)
- `#poster` (div)
- `#title-out` (h3)
- `#sub-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

In the sample, `#title-out` must expose Lantern Night. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native inputs and select, visible readiness independent of theme. No event submission and no print/export feature.

Try the actual sequence: Change title Lantern Night theme Night; title-out and data-theme match. Clear title: INCOMPLETE; restore date/title: POSTER READY. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Native labeled title/subtitle/date/theme persist; text readiness and content are separate. The source preview does not send or schedule any real event.

Static inspection does not establish current browser or assistive-technology results.
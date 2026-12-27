# Songbook Playlist: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#song` (select, Song); options: Morning Tide, Paper Moon, Orchard Bells, Harbor Waltz
- `#slot` (select, New slot); options: 1, 2, 3, 4
- `#move` (button, Move song)
- `#export` (button, Export list)

## Feedback to verify

- `#summary` (span)
- `#songs` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 4 SONGS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native selects, numbered text ordering and explicit action. Titles only, no audio or lyrics and no audio controls.

Try the actual sequence: Choose Harbor Waltz and first position then Move; title becomes first. Export array starts Harbor Waltz. Move another title to last; still 4. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.


## Source-specific keyboard and state check

Native title and slot selects, explicit Move, static numbered rows. Display count alone does not verify order; use row text. No actual audio actions.

Static inspection does not establish current browser or assistive-technology results.
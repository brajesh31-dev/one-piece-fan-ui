# Island Postcard Album: visual tokens

Design chapter: **Postcards**. Ocean-blue ink, cream paper, coral and gold accents support the illustrated nautical scrapbook motif. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#173d60`
- `--jade`: `#b44b3b`
- `--paper`: `#fff8e4`
- `--cream`: `#fff9e8`
- `--red`: `#b44b3b`
- `--gold`: `#dca53e`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state customization

Five named buttons use aria-pressed and restore focus after redraw; position is zero-based in select but displayed as numbered folio. Undo disabled when history empty. Restore enabled only when bookmarks exist; selection and bookmark store themselves are not undone.

Use the actual properties above as override targets while preserving contrast, text labels, hit area and focus rings. Test the representative sample and extended walkthrough at desktop and narrow widths. Do not represent status using color alone or claim official affiliation. Neutral SVG art replaces fan-inspired WebP in distribution; preserve original source illustration rights notice. No export or persistence; reload resets album, bookmarks and history.

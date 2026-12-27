# Postcard Rack: visual tokens

Design chapter: **Postcards**. Ocean-blue ink, cream paper, coral and gold accents support the illustrated nautical scrapbook motif. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#173d60`
- `--jade`: `#226b98`
- `--paper`: `#fff8e4`
- `--cream`: `#fff9e8`
- `--red`: `#b44b3b`
- `--gold`: `#dca53e`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state customization

Named Save/Unsave buttons indicate state via aria-pressed. If filtering removes focused button, Tab to another meaningful control. Zero postcards is intentional, not an error or loss.

Use the actual properties above as override targets while preserving contrast, text labels, hit area and focus rings. Test the representative sample and extended walkthrough at desktop and narrow widths. Do not represent status using color alone or claim official affiliation. Historical v0.1.0 neutral SVG edition remains separate from source; preserve original illustration rights notice. Verified GitHub strict v0.2.0 contains exact original JS/CSS and audited existing type-only declaration plus metadata/software license, no HTML, source or neutral artwork, examples, fixtures or media. Historical v0.1.0 remains preserved. Compatible authorized markup required, the new GitHub package version and named prerelease are verified; public npm deferred. No export; favorites are session-local.

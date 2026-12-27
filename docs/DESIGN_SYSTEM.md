# Design system

The illustrated gallery uses peaceful illustrated nautical stationery with ocean blue, cream, coral and gold accents. Preserve legible text and distinguish action state from visual decoration. Each component's design token file is a snapshot of its actual CSS custom properties; if a CSS update changes a token, update its contract too.

Historical v0.1.0 neutral edition SVG artwork was a fallback not represented as fan illustration; the new strict v0.2.0 omits all artwork/HTML, with Island Postcard Album held source-only. Consumers supply compatible native markup and independently cleared art and review actual state/layout.

## Applying actual CSS tokens

See [theme customization](THEME_CUSTOMIZATION.md) for override approach. Each panel's design/tokens.json reflects its own stylesheet, and its design guide describes real state feedback. Do not replace selectors or switch artwork rights to implement a particular visual theme. Native control labels, focus rings, status text and invalid-state messages remain essential design elements, not decoration. Use the fixture and browser assertions to confirm interaction after any style change.

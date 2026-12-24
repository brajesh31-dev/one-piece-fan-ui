# Sail Swatch: usage

Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice.

## Quick walkthrough

Change only the decorative pattern and its first color.

1. Set `#motif` to `Check`.
2. Set `#a` to `#ffcc00`.

The sample should display **CHECK SWATCH** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Check then first color #ffcc00: summary CHECK SWATCH and style uses rgb(255,204,0). Switch motif and inspect preview.

Model: Two native colors and motif Stripe/Check/Dot produce CSS background from repeating-linear, repeating-conic or radial gradient. Summary reflects motif.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `CHECK SWATCH`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No image export or real navigation.

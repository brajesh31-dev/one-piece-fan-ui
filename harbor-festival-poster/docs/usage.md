# Harbor Festival Poster: usage

Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission.

## Quick walkthrough

Edit the poster headline and switch to Night theme.

1. Set `#title` to `Lantern Night`.
2. Set `#theme` to `Night`.

The sample should display **Lantern Night** at `#title-out`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Change title Lantern Night theme Night; title-out and data-theme match. Clear title: INCOMPLETE; restore date/title: POSTER READY.

Model: Text title/subtitle/date directly reflected via textContent, theme sets poster data-theme. Ready only trimmed title and nonempty date.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Lantern Night`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or external event.

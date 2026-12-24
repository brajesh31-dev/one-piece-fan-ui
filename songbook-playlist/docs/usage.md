# Songbook Playlist: usage

Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio.

## Quick walkthrough

Move the fictional title Harbor Waltz to the first slot; four titles remain.

1. Set `#song` to `Harbor Waltz`.
2. Activate `#move`.

The sample should display **4 SONGS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Choose Harbor Waltz and first position then Move; title becomes first. Export array starts Harbor Waltz. Move another title to last; still 4.

Model: Array of four fictional titles; move removes selected title then inserts at selected position. Selection alone doesn't mutate sequence.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `4 SONGS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

songbook.json array of title strings.

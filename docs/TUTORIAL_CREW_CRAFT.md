# Tutorial: Crew stationery and decorative crafts

Serve the root on loopback HTTP. The panels below model fictional paper-art state locally; no real navigation, food orders, personnel data or external actions. Every panel owns its own state and reloads independently.

## Crew Roles

Open [Crew Roles](../crew-roles/index.html). Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation.

Assign the first member and then Nami to a different role.

Perform these actual fixture actions: click #assign; value #member = Nami; value #role = Songbook keeper; click #assign.

Expected: 2 ASSIGNED at #summary. Read the [component walkthrough](../crew-roles/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../crew-roles/examples/index.html) on a fresh local server, reload before repeating.

## Chore Rota

Open [Chore Rota](../chore-rota/index.html). Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot.

Place the first fictional chore and Robin in a separate time slot.

Perform these actual fixture actions: click #add; value #slot = Midday; value #member = Robin; click #add.

Expected: 2/3 SLOTS at #summary. Read the [component walkthrough](../chore-rota/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../chore-rota/examples/index.html) on a fresh local server, reload before repeating.

## Deck Bunting

Open [Deck Bunting](../deck-bunting/index.html). Design decorative pennants for a fictional celebration, adjusting count and alternating colors.

Preview nine pennants and set the alternating first color.

Perform these actual fixture actions: value #count = 9; value #first = #ffcc00.

Expected: 9 PENNANTS at #summary. Read the [component walkthrough](../deck-bunting/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../deck-bunting/examples/index.html) on a fresh local server, reload before repeating.

## Book Lending

Open [Book Lending](../book-lending/index.html). Lend fictional library titles to imaginary crew members, mark returns, and report available copies.

Lend Island poems once; attempting the same title again leaves counts unchanged.

Perform these actual fixture actions: click #lend; click #lend.

Expected: 2 AVAILABLE at #summary. Read the [component walkthrough](../book-lending/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../book-lending/examples/index.html) on a fresh local server, reload before repeating.

## Songbook Playlist

Open [Songbook Playlist](../songbook-playlist/index.html). Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio.

Move the fictional title Harbor Waltz to the first slot; four titles remain.

Perform these actual fixture actions: value #song = Harbor Waltz; click #move.

Expected: 4 SONGS at #summary. Read the [component walkthrough](../songbook-playlist/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../songbook-playlist/examples/index.html) on a fresh local server, reload before repeating.

## Scrapbook Packing

Open [Scrapbook Packing](../scrapbook-packing/index.html). Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook.

Check a stationery item and use Pack all to select all five.

Perform these actual fixture actions: click #list input:nth-of-type(1); click #pack.

Expected: 5/5 PACKED at #summary. Read the [component walkthrough](../scrapbook-packing/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../scrapbook-packing/examples/index.html) on a fresh local server, reload before repeating.

## Sail Swatch

Open [Sail Swatch](../sail-swatch/index.html). Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice.

Change only the decorative pattern and its first color.

Perform these actual fixture actions: value #motif = Check; value #a = #ffcc00.

Expected: CHECK SWATCH at #summary. Read the [component walkthrough](../sail-swatch/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../sail-swatch/examples/index.html) on a fresh local server, reload before repeating.

## Seashell Mosaic

Open [Seashell Mosaic](../seashell-mosaic/index.html). Create a 4×4 original shell mosaic with optional mirror pairing and undo.

Place one cream tile with mirror enabled; its paired tile fills.

Perform these actual fixture actions: click [aria-label="Tile 1 empty"].

Expected: 2/16 TILES at #summary. Read the [component walkthrough](../seashell-mosaic/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../seashell-mosaic/examples/index.html) on a fresh local server, reload before repeating.

## Nautical Memory

Open [Nautical Memory](../nautical-memory/index.html). Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count.

Reveal the fixed matching Shell pair and verify one completed attempt.

Perform these actual fixture actions: click [aria-label="Card 1"]; click [aria-label="Card 6"].

Expected: 1/4 PAIRS · 1 MOVES at #summary. Read the [component walkthrough](../nautical-memory/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../nautical-memory/examples/index.html) on a fresh local server, reload before repeating.

## Harbor Festival Poster

Open [Harbor Festival Poster](../harbor-festival-poster/index.html). Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission.

Edit the poster headline and switch to Night theme.

Perform these actual fixture actions: value #title = Lantern Night; value #theme = Night.

Expected: Lantern Night at #title-out. Read the [component walkthrough](../harbor-festival-poster/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../harbor-festival-poster/examples/index.html) on a fresh local server, reload before repeating.

## Photo Journal

Open [Photo Journal](../photo-journal/index.html). Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive.

Save the initial sample Market postcards caption and filter to garden; the entry remains saved.

Perform these actual fixture actions: click #add; value #search = garden.

Expected: 0/1 ENTRIES at #summary. Read the [component walkthrough](../photo-journal/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../photo-journal/examples/index.html) on a fresh local server, reload before repeating.

## Souvenir Islands

Open [Souvenir Islands](../souvenir-islands/index.html). Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map.

Toggle the Meadow collectible on the decorative fictional chart.

Perform these actual fixture actions: click #islands button:first-of-type.

Expected: 1/4 COLLECTED at #summary. Read the [component walkthrough](../souvenir-islands/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../souvenir-islands/examples/index.html) on a fresh local server, reload before repeating.

## Review and next steps

Distinguish the baseline state from fixture result and a filter/view from model mutation. Test keyboard labels, disabled actions and real output at narrow widths. Read [testing](TESTING.md), [accessibility review](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).

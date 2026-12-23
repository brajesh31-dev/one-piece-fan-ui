# One Piece — Unofficial Fan UI

25 independent functional postcard, galley, crew notebook and souvenir craft controls. Inspired by One Piece, featured in [Anime Corner Summer 2026 rankings](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). Original generated fan-inspired illustrations, no official assets, copied frames, official script or logos, no endorsement or affiliation. MIT original software only, excludes anime IP and fan illustrations. Fictional local stationery and creative activities only; no piracy, real navigation or external actions.

Open index.html via a local static server or each component independently without network. Local archive install: `npm install --offline ./component-archive.tgz`. No registry publishing.

## Components

- [Island Postcard Album](island-postcard-album/): Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits.
- [Postcard Rack](postcard-rack/): Filter an imaginary rack of collected postcards by scene and saved favorites.
- [Souvenir Tally](souvenir-tally/): Record quantities in fictional market souvenir categories, with adjustable counts and an overall total.
- [Island Index](island-index/): Sort fictional postcard groups by island name or collection size, with a live search.
- [Wax Seal](wax-seal/): Design an original decorative wax seal with a short monogram, shape and color; no official symbol.
- [Shell Catalog](shell-catalog/): Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog.
- [Coastal Palette](coastal-palette/): Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and copy a local hex list.
- [Galley Menu](galley-menu/): Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice.
- [Citrus Crates](citrus-crates/): Adjust imaginary crate capacities and count filled crates and spare slots.
- [Tea Tray](tea-tray/): Arrange up to six fictional tea cups on an illustrated tray and clear individual positions.
- [Recipe Card Tokens](recipe-card-tokens/): Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance.
- [Galley Tickets](galley-tickets/): Manage sample galley order tickets, with priority insertion, first ticket completion and undo.
- [Pantry Shelf](pantry-shelf/): Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only.
- [Crew Roles](crew-roles/): Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation.
- [Chore Rota](chore-rota/): Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot.
- [Deck Bunting](deck-bunting/): Design decorative pennants for a fictional celebration, adjusting count and alternating colors.
- [Book Lending](book-lending/): Lend fictional library titles to imaginary crew members, mark returns, and report available copies.
- [Songbook Playlist](songbook-playlist/): Arrange an imaginary songbook sequence, move the selected original title to another slot, and export the list. No copyrighted lyrics or audio.
- [Scrapbook Packing](scrapbook-packing/): Check off imaginary stationery supplies and calculate the number packed in a paper travel scrapbook.
- [Sail Swatch](sail-swatch/): Preview an original decorative fabric swatch with colors, pattern and border choices. Not functional sail design or navigation advice.
- [Seashell Mosaic](seashell-mosaic/): Create a 4×4 original shell mosaic with optional mirror pairing and undo.
- [Nautical Memory](nautical-memory/): Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count.
- [Harbor Festival Poster](harbor-festival-poster/): Compose a local festival poster preview with original headline, subtitle, date, and color theme. No event submission.
- [Photo Journal](photo-journal/): Record a fictional illustrated album entry with date, caption and category, search saved entries, and export the complete archive.
- [Souvenir Islands](souvenir-islands/): Mark collectible souvenir icons on a decorative fictional island chart; this is not a route planner or real navigation map.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.

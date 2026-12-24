# Tutorial: Build a fictional postcard collection

Serve the root on loopback HTTP. The panels below model fictional paper-art state locally; no real navigation, food orders, personnel data or external actions. Every panel owns its own state and reloads independently.

## Island Postcard Album

Open [Island Postcard Album](../island-postcard-album/index.html). Arrange five original island postcard illustrations into a numbered album, choose a layout, edit captions, preserve a named bookmark and undo album edits.

Move Lantern Festival to the first folio and switch to strip layout; all five postcard identities remain unique.

Perform these actual fixture actions: click [aria-label="Select Lantern Festival"]; value #position = 0; click #move; value #layout = strip.

Expected: 5/5 UNIQUE · STRIP at #summary. Read the [component walkthrough](../island-postcard-album/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../island-postcard-album/examples/index.html) on a fresh local server, reload before repeating.

## Postcard Rack

Open [Postcard Rack](../postcard-rack/index.html). Filter an imaginary rack of collected postcards by scene and saved favorites.

Save Blue Harbor and turn on Harbor plus favorites-only filtering.

Perform these actual fixture actions: click #rack button:first-of-type; value #scene = Harbor; click #favorites.

Expected: 1 POSTCARDS at #summary. Read the [component walkthrough](../postcard-rack/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../postcard-rack/examples/index.html) on a fresh local server, reload before repeating.

## Souvenir Tally

Open [Souvenir Tally](../souvenir-tally/index.html). Record quantities in fictional market souvenir categories, with adjustable counts and an overall total.

Add a cloth pennant to the initial three fictional souvenirs.

Perform these actual fixture actions: value #item = Cloth pennant; click #add.

Expected: 4 SOUVENIRS at #summary. Read the [component walkthrough](../souvenir-tally/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../souvenir-tally/examples/index.html) on a fresh local server, reload before repeating.

## Island Index

Open [Island Index](../island-index/index.html). Sort fictional postcard groups by island name or collection size, with a live search.

Sort by count and search snow; only Snowy Harbor remains.

Perform these actual fixture actions: value #sort = count; value #search = snow.

Expected: 1 ISLANDS at #summary. Read the [component walkthrough](../island-index/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../island-index/examples/index.html) on a fresh local server, reload before repeating.

## Wax Seal

Open [Wax Seal](../wax-seal/index.html). Design an original decorative wax seal with a short monogram, shape and color; no official symbol.

Switch to a square decorative seal and enter the ABC monogram.

Perform these actual fixture actions: value #shape = Square; value #mono = ABC.

Expected: SQUARE SEAL at #summary. Read the [component walkthrough](../wax-seal/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../wax-seal/examples/index.html) on a fresh local server, reload before repeating.

## Shell Catalog

Open [Shell Catalog](../shell-catalog/index.html). Catalog imaginary shell specimens by name, prevent duplicates, and export the local catalog.

Add the fictional Spiral specimen twice; the duplicate is rejected.

Perform these actual fixture actions: click #add; click #add.

Expected: 1 SHELLS at #summary. Read the [component walkthrough](../shell-catalog/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../shell-catalog/examples/index.html) on a fresh local server, reload before repeating.

## Coastal Palette

Open [Coastal Palette](../coastal-palette/index.html). Compose a four-color swatch strip for an illustrated coastal sketch, reorder adjacent colors and copy a local hex list.

Replace the first swatch then swap it with the second.

Perform these actual fixture actions: value #color = #008877; click #set; click #swap.

Expected: #b44b3b · #008877 · #dca53e · #fff8e4 at #hex. Read the [component walkthrough](../coastal-palette/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../coastal-palette/examples/index.html) on a fresh local server, reload before repeating.

## Review and next steps

Distinguish the baseline state from fixture result and a filter/view from model mutation. Test keyboard labels, disabled actions and real output at narrow widths. Read [testing](TESTING.md), [accessibility review](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).

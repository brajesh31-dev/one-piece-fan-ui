# Tutorial: Fictional galley paper models

Serve the root on loopback HTTP. The panels below model fictional paper-art state locally; no real navigation, food orders, personnel data or external actions. Every panel owns its own state and reloads independently.

## Galley Menu

Open [Galley Menu](../galley-menu/index.html). Build an imaginary shared menu by selecting decorative dish cards and calculate the number selected. No dietary advice.

Select Citrus plate and Tea tray; count the two fictional cards.

Perform these actual fixture actions: click #menu button:nth-child(1); click #menu button:nth-child(2).

Expected: 2 MENU CARDS at #summary. Read the [component walkthrough](../galley-menu/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../galley-menu/examples/index.html) on a fresh local server, reload before repeating.

## Citrus Crates

Open [Citrus Crates](../citrus-crates/index.html). Adjust imaginary crate capacities and count filled crates and spare slots.

Divide twelve paper tokens into imaginary six-slot crates.

Perform these actual fixture actions: value #tokens = 12.

Expected: 2 CRATES · 0 FREE SLOTS at #summary. Read the [component walkthrough](../citrus-crates/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../citrus-crates/examples/index.html) on a fresh local server, reload before repeating.

## Tea Tray

Open [Tea Tray](../tea-tray/index.html). Arrange up to six fictional tea cups on an illustrated tray and clear individual positions.

Place the selected color in the currently empty second position.

Perform these actual fixture actions: click [aria-label="Tray slot 2 empty"].

Expected: 3/6 CUPS at #summary. Read the [component walkthrough](../tea-tray/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../tea-tray/examples/index.html) on a fresh local server, reload before repeating.

## Recipe Card Tokens

Open [Recipe Card Tokens](../recipe-card-tokens/index.html). Scale an imaginary recipe-card set of decorative paper recipe tokens, not real quantities or dietary guidance.

Scale the decorative recipe-card sticker set to three.

Perform these actual fixture actions: value #sets = 3.

Expected: 15 STICKERS at #summary. Read the [component walkthrough](../recipe-card-tokens/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../recipe-card-tokens/examples/index.html) on a fresh local server, reload before repeating.

## Galley Tickets

Open [Galley Tickets](../galley-tickets/index.html). Manage sample galley order tickets, with priority insertion, first ticket completion and undo.

Insert a priority Fruit ticket and serve the front, leaving one waiting.

Perform these actual fixture actions: click #add; value #dish = Fruit; click #first; click #add; click #serve.

Expected: 1 WAITING at #summary. Read the [component walkthrough](../galley-tickets/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../galley-tickets/examples/index.html) on a fresh local server, reload before repeating.

## Pantry Shelf

Open [Pantry Shelf](../pantry-shelf/index.html). Organize fictional pantry labels by shelf and quantities, preventing duplicate item names. Stock labels only.

Add the initial Tea label of two units, then reject its duplicate.

Perform these actual fixture actions: click #add; click #add.

Expected: 2 LABELLED ITEMS at #summary. Read the [component walkthrough](../pantry-shelf/docs/usage.md) for boundaries, rejection and recovery. Run the [example](../pantry-shelf/examples/index.html) on a fresh local server, reload before repeating.

## Review and next steps

Distinguish the baseline state from fixture result and a filter/view from model mutation. Test keyboard labels, disabled actions and real output at narrow widths. Read [testing](TESTING.md), [accessibility review](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).

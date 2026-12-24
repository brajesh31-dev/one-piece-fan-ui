# Nautical Memory: usage

Match four pairs of original nautical postcard motifs, including a keyboard-friendly restart and attempt count.

## Quick walkthrough

Reveal the fixed matching Shell pair and verify one completed attempt.

1. Activate `[aria-label="Card 1"]`.
2. Activate `[aria-label="Card 6"]`.

The sample should display **1/4 PAIRS · 1 MOVES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Activate Card 1 and Card 6: Shell pair 1/4, one move. Try mismatch and next pair, observe move increment. Restart resets same fixed deck.

Model: Fixed eight-item deck with four duplicate motifs, temporary open index list, matched Set, attempt count. Each second distinct open adds move; matched cards disabled. A subsequent turn clears mismatch.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/4 PAIRS · 1 MOVES`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export or audio.

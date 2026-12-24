# Chore Rota: usage

Schedule sample creative chores in three fictional time slots; reject double booking of the same crew member or slot.

## Quick walkthrough

Place the first fictional chore and Robin in a separate time slot.

1. Activate `#add`.
2. Set `#slot` to `Midday`.
3. Set `#member` to `Robin`.
4. Activate `#add`.

The sample should display **2/3 SLOTS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Assign initial slot, select Midday without changing member: conflict. Select Robin, Add, now 2/3 slots. Clear Morning: frees slot and original member.

Model: Object keys Morning/Midday/Afternoon; each slot has member/chore; duplicate occupied slot or repeated member rejected. Clear removes key.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2/3 SLOTS`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No export, notification or personnel records.

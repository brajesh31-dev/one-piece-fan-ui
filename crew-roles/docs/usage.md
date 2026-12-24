# Crew Roles: usage

Assign imaginary crew members to peaceful creative roles, one role per member, with unique assignment validation.

## Quick walkthrough

Assign the first member and then Nami to a different role.

1. Activate `#assign`.
2. Set `#member` to `Nami`.
3. Set `#role` to `Songbook keeper`.
4. Activate `#assign`.

The sample should display **2 ASSIGNED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Assign initially selected member then select Nami using same role: count remains one, conflict status. Choose Songbook keeper and assign, count two. Remove Nami to free role.

Model: Object maps member to role; no role shared by different members. Assign existing member to free role replaces their association. Remove deletes member key.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 ASSIGNED`; the full interaction test covers additional behavior. These exercises use fictional paper-scrapbook data, not connected services.

No external crew or personnel records.

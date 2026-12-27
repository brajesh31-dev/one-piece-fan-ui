# Threat model

Trust boundary: static UI and same-origin fixture files versus browser host, hosting service, package installer and developer test runtime.

| Risk | Control | Verification |
| --- | --- | --- |
| User text interpreted as script | DOM textContent / native control APIs | source safeguards + interaction tests |
| Unexpected external communication | no runtime network API; local examples use relative fixture fetch | static search against runtime functions |
| Accidental fan artwork publication under software license | raw source private, exact strict code-only allowlist (no HTML/art/neutral replacements/examples/new declarations); independently approved destination | manifest/archive validation |
| Dependency drift | exact lock with integrity, audit, no production dependencies | development dependency review |
| Workflow credential overreach | least-privilege workflow jobs, pinned checkouts, no persisted credentials | workflow review |
| Broken release or asset | actual responsive tests, clean offline archive installs, installed JS/CSS response provenance, exact Pages asset checks | CI gates |

Residual risks include browser/hosting vulnerabilities, malicious forks or changes, newly reported dependencies and human review mistakes. Do not execute untrusted forks with secrets. Report genuine security issues privately; do not disclose exploit details in public.

## Actual local data boundaries

| Control | Data source | Risk boundary |
| --- | --- | --- |
| Shell Catalog | user-entered name/color | explicit JSON download only; no real specimen service |
| Galley Menu | fixed fictional dish names and selection Set | selected names only, no payment or nutrition API |
| Songbook Playlist | four fictional names/order | strings only, no music or audio |
| Photo Journal | user-entered date/caption/category | local array, explicit download; avoid sensitive content |
| Crew Roles and Chore Rota | fictional member/assigned task | ephemeral state; no identity or calendar synchronization |

Components render free-text labels with textContent so angle brackets are shown as text. Native controls and value checks prevent specific invalid sample states; they are not an application authorization layer. Static scanning flags dynamic evaluation, injection sinks and runtime network primitives; this is not exhaustive penetration testing. Locked dev dependency audit and manual release separation reduce supply-chain risk. If actual vulnerability discovered, preserve necessary reproduction privately, test real fix, and use [triage](TRIAGE_RUNBOOK.md).

The old v0.1.0 neutral artwork/HTML release is immutable. Strict v0.2.0 excludes Island Postcard Album due fixed CSS artwork; eligible generic Crew Roles/Chore Rota/Book Lending values originate from host, named source fixtures stay out. Text-only Songbook titles are not audio or lyric reproduction. No real navigational, payment, booking, communications, food or dangerous guidance. Exact original JS/CSS and existing audited type-only byte comparisons and actual installed HTTP response paths are required, not source fallback. No public npm staging now. See [Package inventory](PACKAGES.md).

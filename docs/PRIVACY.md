# Privacy by design

The local controls use fictional data in the current browser page. The project does not require user accounts, tracking, server-side storage or network APIs. A gallery preview loads a same-origin component page; developer examples retrieve a relative local JSON fixture only.

Exports are generated as explicitly initiated local downloads. Do not enter personal, financial or confidential information. Reloading a component returns its default state; local downloads remain in your device's download directory. GitHub Pages and GitHub Packages are separate hosted services subject to their own policies.

## Local exports and example data

Shell catalog exports name/color records; galley menu exports selected fictional dish names; songbook exports ordered fictional titles; photo journal exports date/caption/category records. Each download is explicitly activated by the user. They do not upload files, transmit data or create remote records. A search filter in journal affects visibility only; export contains all entries, not merely visible examples. For this reason use fictional non-sensitive captions.

The gallery and example runner load same-origin local assets and fixtures. Component runtime code has no network API endpoints. This does not imply a host website, browser extension or modified package cannot have its own data handling. When embedding original software retain local paths, inspect your host environment and add your own privacy review for any new persistence or communication. Do not introduce invisible analytics or transmission as a design-only change.

State normally resets on page reload. Local downloaded files remain where the browser stores them; delete them using your browser or filesystem if they contain unwanted text. The repository has no account data removal feature because it does not manage accounts or store server records. See [threat model](THREAT_MODEL.md) and [security policy](../SECURITY.md).

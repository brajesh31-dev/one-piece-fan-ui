# Security policy

## Supported versions

Historical v0.1.0 was published as neutral HTML/SVG format. New strict v0.2.0 proposed, no actual release asserted. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/one-piece-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Candidate provenance and host security

Source manifests private, original art untouched, past release immutable. Strict candidate 24 generic audited JS/CSS and existing vetted type-only declarations plus umbrella, approved code-focused docs/license/metadata; Island Postcard Album held due CSS art. Exclude HTML/art/neutral replacements/examples/named source values beyond identity/new types/media and tools. Generic host names remain synthetic. Songbook titles are text only, no audio playback or protected music. No real booking, payment, navigation or communications.

Verify tar allowlist, original actual JS/CSS/type bytes, scope/name/version/export paths, digest and isolated offline install. Actual installed browser response path and bytes must match source, separate authorized markup/art test fixture only; no source fallback. Historical neutral-stage checks not strict proof. Keep private reports and exact actual source/host security/advisory coverage evidence. Public npm staging deferred; no legacy publisher invocation or visibility/permission bypass. See [Package inventory](docs/PACKAGES.md), [Privacy](docs/PRIVACY.md), [Release](docs/RELEASE.md).

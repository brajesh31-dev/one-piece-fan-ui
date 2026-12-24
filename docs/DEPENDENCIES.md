# Dependency policy

All 26 production package manifests have no runtime dependencies. The development-only Playwright version is pinned in tools/test-runtime/package.json and its lockfile; CI installs with npm ci. Browser installs run only for local first-party test pages. Compare releases and advisories before updating.

The scheduled read-only security workflow audits the development lock without silently modifying source. Keep Dependabot alerts, security updates and private vulnerability reporting enabled wherever available; verify their repository settings independently. Review legitimate automated security fixes and version-update proposals promptly, run relevant tests and merge verified repairs through the repository’s normal review process. The one-maintained-main preference applies to our source delivery history, not to suppressing protective security-update branches or pull requests. Do not weaken security automation to enforce a branch-count preference. Prefer independently assessed, one-path commits when manually implementing a fix, with genuine test evidence.

Consult [GitHub Advisory Database](https://github.com/advisories), [Playwright releases](https://github.com/microsoft/playwright/releases) and [official npm audit guidance](https://docs.npmjs.com/cli/v11/commands/npm-audit).

## Lockfile review workflow

The production 26 package manifests intentionally have zero runtime dependency entries and no install/publication lifecycle scripts. The browser tooling has its own private manifest and integrity lock under tools/test-runtime. A dependency update must be justified by a real advisory, browser compatibility issue or verified maintenance need, not generated merely for commit frequency.

When auditing, inspect the actual version and lockfile integrity and use advisory tooling from the official service. A result of zero vulnerabilities at the tested time is a point-in-time observation, not a permanent guarantee. If an advisory is reported, identify affected package/version and actual use; choose a compatible fixed version and update lock with verified integrity. Install locked tooling without scripts and run browser and source/code-only archive checks.

Do not commit local npm cache, node_modules, temporary token config, browser binaries, or build outputs. Current source code-only staging retains no production dependencies. Managed shell download can fail independently of source runtime; record the failure and require CI gate instead of claiming the download succeeded. See [testing](TESTING.md), [threat model](THREAT_MODEL.md) and [triage](TRIAGE_RUNBOOK.md).

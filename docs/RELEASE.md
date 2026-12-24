# Release process

The only upstream branch is main. A release tag marks an exact verified commit; a tag is not another branch. Do not create releases from unverified revisions or overwrite an existing version.

1. Run source, browser, example, security and archive checks; review changelog and scope of license.
2. Dispatch "Publish verified code-only release" manually from main after the checks pass. The workflow stages code-only packages, validates each archive, creates checksums, and creates a GitHub release at the exact commit (v0.1.0 for the first candidate).
3. Confirm the release tag, asset count and checksums on GitHub.
4. Dispatch "Publish code-only GitHub Packages" manually from main. It validates staged archives and checks registry state before publishing; matching already-existing archives may be skipped on a retry, differing archives fail. No public npm registry publish.
5. Verify package metadata/visibility, version and actual install with authorized credentials. Never claim publication before verification.

Explicit release attachments and code-only registry archives exclude fan WebPs. GitHub itself also offers automatic source archives for a release tag; those may contain the already-public source artwork and are not the reusable software-only package assets. The code-only registry archives exclude fan WebPs and use neutral geometric SVGs. The underlying anime IP and illustrations remain excluded from MIT.

## Preflight checklist for maintainers

| Check | Evidence or stop condition |
| --- | --- |
| Branch/head | sole main, expected verified commit and append history |
| CI | passing final Pages verify/deploy workflow |
| Source archive | 26 clean explicit offline installs |
| Staged code-only | 26 archives; neutral SVG only, checked paths and digests |
| Audit | locked development dependency advisory result; investigate findings |
| Existing release/package | inspect exact version and integrity; never overwrite |
| Package destination | explicit GitHub registry only, authorized scope, quota and visibility |
| Secrets | CI-scoped credentials only, temporary npm configuration, no committed token |

The protected distribution workflow is product-specific: it creates a separate code-only stage, runs source/neutral browser and embedding tests, installs archives offline and checks SHA512 integrity. Explicit attachments contain source code and neutral decoration, not third-party fan art. Keep original art in the already-public source repository with the notice. Source manifests are private to prevent accidental public registry publication.

## Failure handling and retry

If a workflow is interrupted, inspect current exact GitHub state before retry. For an existing release tag verify target commit and assets, never overwrite simply to make a green status. For package lookup, distinguish matching version and integrity, missing version, and auth or network error. The publisher only treats explicit not-found as a candidate for publication; matching published archive integrity may be skipped; a differing archive is a hard failure. Do not attempt alternate credentials, public npm registry or forced branch updates. Verify every result after dispatch.

## Visibility and cost

Personal GitHub package defaults may be private. Repository visibility does not automatically establish package visibility. Public conversion must be authorized because GitHub documents that it cannot be reversed to private. Check current billing usage and quota before publishing private packages. Do not authorize paid consumption on the owner's behalf merely because a repository release was requested.

The intended commands in component READMEs are conditional on actual publication. Keep local archive installation instructions usable independently.

## Distribution contents and verification

A release candidate consists of 25 standalone packages and one umbrella archive. The code-only staging command validates an empty destination, copies source allowlisted paths from manifests, replaces the source WebP assets with neutral geometric SVGs and updates reference suffixes. It sets explicit GitHub registry metadata for the staged manifests. The original illustrated manifests remain private and unchanged.

The stage then packs each actual directory and installs each archive into a separate temporary location in offline mode. It checks essential entry, style, script, license and neutral artwork files, excludes WebPs and forbidden generated/private files, computes SHA256 and SHA512 digests, and records them in the archive manifest. Repeat full component/gallery tests and fixture tests against staged root. An illustrated-source success alone is insufficient, because the neutral edition can otherwise have rewritten path or missing asset regressions.

The workflows require explicit manual confirmation strings documented in their dispatch UI. The release workflow validates that the tag does not already exist, attaches the verified code-only tarballs plus checksum and package index, and targets the tested commit. The package workflow uses only CI-provided credentials for GitHub's registry, checks version and integrity, and validates published metadata. No token should enter the source repository or logs.

## Post-publication checklist

Confirm exact release tag target, attachment count and checksum listing before reporting. For each intended registry package, verify scope, name, version, digest, visibility and an authorized install. If the owner requests only the umbrella, do not silently publish component packages beyond scope. Document actual publication outcome and any blocked portions. For a future release, version changes must be real and tested rather than overwriting an immutable prior artifact. Link the successful gallery from About only after live verification.

# Issue triage and regression runbook

Use this decision path for real user-submitted issues, not to create artificial tickets or close nonexistent issues. A valid report should have reproducible behavior, an affected component or workflow, and a concrete expected outcome.

## Identify the layer

| Symptom | First check | Likely layer |
| --- | --- | --- |
| Gallery missing panel | matching card/search/category and standalone entry | catalog or gallery |
| Panel opens but no art | actual relative asset path and decode | package/art |
| Form state does not change | current values, native event, selectors | interaction |
| Example says Unexpected | expected fixture and current actual output | integration harness |
| Offline install fails | archive path, lock flags, package file allowlist | package content |
| Security concern | private reporting route, avoid public exploit detail | security |
| Pages missing deployment | exact main commit's verify/deploy jobs | CI |

Start with a fresh checkout or reload. Reproduce in original unmodified component with fictional inputs. Note the visible status, expected behavior, browser and viewport. Inspect the component's actual DOM contract, independent behavioral test and test fixtures. If the problem is only on installed copy, reconstruct the offline archive using documented commands, rather than adding network dependencies.

## Prioritize and resolve

For a functional regression (e.g. tray tokens exceed twelve, roster permits duplicate role, timetable accepts overlap), reproduce with an assertion failing before changing implementation. Repair actual state logic, update tests to capture failure and retest. Do not simply edit the expected output to pass. For visual defects, reproduce at all three widths and preserve readable focus state and feedback. For security reports, use private reporting and limit disclosure to necessary evidence; never include copied credentials or personal data.

For package/CI failures inspect the exact revision, workflow permissions, expected artifact digest and stage. A failure in managed browser download proves unavailable verification, not component success. Use a verified local browser for development diagnosis where available, document the limitation, and require remote gate before deploying. No forced bypass.

## Evidence of resolution

Use one genuine changed path per commit on the repository's single main branch. Test affected controls and the complete regression suite when shared tooling changes. Check static contracts, security, offline archives and stage code-only edition where relevant. Keep detailed notes on actual fixes and limitations. Close a legitimate issue only after its requested change is implemented and verified or it has a substantiated disposition. Do not fabricate issues, approvals, commits or releases.

See [SECURITY](../SECURITY.md), [CONTRIBUTING](../CONTRIBUTING.md), [testing](TESTING.md) and [release](RELEASE.md).

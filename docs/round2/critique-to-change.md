# Critique-to-change table

Draft. Assumes the Round 1 critique we received is the counterpart inspection (IN-01 to IN-08). Replace the rows if it was a separate critique.

| Critique | Raised in Round 1 | Issue | What changed | Evidence |
| --- | --- | --- | --- | --- |
| IN-01 | Report deletion not limited to administrators | [#33](https://github.com/Syph5000/campus-lost-and-found/issues/33) | Administrator middleware protects deletion | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); route tests under “IN-01 administrator-only deletion” |
| IN-02 | Deletion permissions not mapped or tested | [#34](https://github.com/Syph5000/campus-lost-and-found/issues/34) | Permission, eligibility and database-state cases added | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); route tests under “IN-01 administrator-only deletion” |
| IN-03 | AI-assisted code and test coverage not documented | [#35](https://github.com/Syph5000/campus-lost-and-found/issues/35) | Added contribution and coverage map | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); [coverage map](../testing/lab12-coverage.md); test “IN-03 student home and My Reports render” |
| IN-04 | Recent-list query limit not bound | [#36](https://github.com/Syph5000/campus-lost-and-found/issues/36) | LIMIT now passed through a placeholder | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); test “IN-04 recent reports respect the supplied limit” |
| IN-05 | Password limit not checked in UTF-8 bytes | [#37](https://github.com/Syph5000/campus-lost-and-found/issues/37) | Registration checks byte length | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); tests “IN-05 registration password byte limit” (72 and 73 bytes) |
| IN-06 | Unused model exports | [#38](https://github.com/Syph5000/campus-lost-and-found/issues/38) | Unused model methods removed | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); PR diff; full suite passes |
| IN-07 | Unclear browse type filter name | [#39](https://github.com/Syph5000/campus-lost-and-found/issues/39) | Renamed to itemType in the controller | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); test “IN-07 status query still filters on report type” |
| IN-08 | Login and claim review mixed responsibilities | [#40](https://github.com/Syph5000/campus-lost-and-found/issues/40) | Separated into helpers, one transaction kept | [PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); both tests named “IN-08 …” |
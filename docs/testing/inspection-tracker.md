# Campus Lost and Found ? Lab 1.2

## Received inspection

The counterpart report identifies commit f8f25e1, 27 December 2026, 35 minutes. It lists Janel Laynes as author and Eloreta, Jake Roi as reader, inspector, recorder and moderator. The recommendation was **Accept after fixes**. Reported totals were 0 Critical, 1 Major, 3 Minor and 4 Trivial.

| Finding | Reported severity | GitHub |
| --- | --- | --- |
| IN-01 — Enforce administrator-only report deletion | Major | [#33](https://github.com/Syph5000/campus-lost-and-found/issues/33) |
| IN-02 — Map and test report deletion permissions | Minor | [#34](https://github.com/Syph5000/campus-lost-and-found/issues/34) |
| IN-03 — Document AI-assisted code and test coverage | Trivial | [#35](https://github.com/Syph5000/campus-lost-and-found/issues/35) |
| IN-04 — Bind recent-list query limits | Minor | [#36](https://github.com/Syph5000/campus-lost-and-found/issues/36) |
| IN-05 — Check the password limit in UTF-8 bytes | Minor | [#37](https://github.com/Syph5000/campus-lost-and-found/issues/37) |
| IN-06 — Review unused model exports | Trivial | [#38](https://github.com/Syph5000/campus-lost-and-found/issues/38) |
| IN-07 — Clarify the browse type filter name | Trivial | [#39](https://github.com/Syph5000/campus-lost-and-found/issues/39) |
| IN-08 — Separate login and claim review responsibilities | Trivial | [#40](https://github.com/Syph5000/campus-lost-and-found/issues/40) |

## Changes for review

The findings refer to f8f25e1. All eight have changes on this branch. GitHub closure awaits merge. [Two final runs](remediation-runs.txt) passed 30 tests each. The [previous runs](inspection-runs.txt) cover the earlier 21-test suite.

| Finding | Change and verification |
| --- | --- |
| IN-01 and IN-02 | Administrator middleware protects deletion. Five route cases check permissions, status eligibility and database state. |
| IN-03 | [AI contribution and coverage map](lab12-coverage.md) distinguishes automated checks from manual evidence. |
| IN-04 | The item query binds LIMIT through a placeholder. Tests request one and two rows. The unused recent-claims query was removed under IN-06. |
| IN-05 | Registration checks UTF-8 bytes. ASCII and multibyte inputs pass at 72 and fail at 73 bytes. Sign-in keeps its existing limit for compatibility with previously registered accounts. |
| IN-06 | Removed userModel.existsByStudentIdOrEmail and claimModel.listForAdmin, countByStatus and listRecent after checking tracked JavaScript for callers. Item model methods with similar names remain in use. |
| IN-07 | The browse controller now uses itemType internally. The existing status query and template key are unchanged. The found filter includes the cap and excludes the lost bag. |
| IN-08 | Login separates authentication from session creation. Claim review separates the locked read and decision writes while retaining one transaction. Tests cover portal permissions, rejected and competing claims, approval and finality. |

## Walkthrough of this project

Use the [15-minute walkthrough guide](walkthrough.md) for routes/items.js, controllers/itemController.js and models/itemModel.js at commit 061fbb6.

| Session record | Actual details |
| --- | --- |
| Date and duration | Pending |
| Presenter and attendees | Pending |
| Questions and observations | Pending |
| Follow-up items | Pending |

## Exchange

[Outgoing Project Hanap report](inspection-report.md). Delivery and a live inspection session remain unconfirmed.

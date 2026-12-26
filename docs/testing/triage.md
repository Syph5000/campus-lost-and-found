# Step 9 — Campus Document Request System

These are the instructor's hypothetical cases. The team has 16 hours total across three people. Protect credentials and records first, then keep the demonstration usable. The running total counts scheduled work only.

| Order | ID | Defect | Where it shows | Severity | Priority | Estimate (h) | Running hours | Decision |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- |
| 1 | H-04 | Failed login logs the typed password | Server log | Critical | P1 | 1 | 1 | Fix |
| 2 | H-01 | Changing the URL ID exposes another student's request | /requests/:id | Critical | P1 | 2 | 3 | Fix |
| 3 | H-05 | Missing CSRF token permits cross-site submissions | /requests/new | Major | P1 | 2 | 5 | Fix |
| 4 | H-11 | Database outage exposes stack, paths and database user | All pages | Critical | P1 | 1 | 6 | Fix |
| 5 | H-12 | GET logout permits forced sign-out | Navigation bar | Minor | P1 | 1 | 7 | Fix |
| 6 | H-07 | Refresh creates an identical request | /requests | Major | P1 | 1.5 | 8.5 | Fix |
| 7 | H-10 | Focus outlines missing everywhere | All pages | Major | P1 | 0.5 | 9 | Fix |
| 8 | H-09 | Queue takes 9 seconds with 500 requests against a 2-second target | /admin/queue | Minor | P2 | 4 | 13 | Fix |
| 9 | H-14 | Queue times are eight hours behind | /admin/queue | Minor | P2 | 2 | 15 | Fix |
| 10 | H-13 | Long purpose pushes table off phone screen | /requests | Minor | P2 | 1 | 16 | Fix |
| **Cutoff** | | **16 hours used** | | | | | **16** | **Stop** |
| 11 | H-06 | Status uses colour alone | /requests | Major | P2 | 1.5 | 16 | Defer |
| 12 | H-03 | Empty month crashes report with HTTP 500 | /admin/reports/monthly | Major | P2 | 3 | 16 | Defer |
| 13 | H-08 | Excel garbles ñ in exported names | /admin/export | Minor | P3 | 2 | 16 | Defer |
| 14 | H-15 | Imports above 1,000 rows fail | /admin/import | Minor | P4 | 5 | 16 | Defer |
| 15 | H-02 | Heading says “Registar Office” | /login | Trivial | P4 | 0.25 | 16 | Defer |

Total estimated work is 27.75 hours. Deferred work is 11.75 hours. Forced logout has a workaround, but it can interrupt any live demonstration. The queue still loads, but it misses an explicit time target.

## Known issues for the exercise system

- H-06 — Students who cannot distinguish the colours may miss their status, so schedule text labels first next sprint after restoring keyboard access and the phone layout this round.
- H-03 — An empty month gives the office head a 500 error, but the report is only needed at month end and can be scheduled before then.
- H-08 — Excel may display ñ incorrectly, so check names against the original records until export encoding is fixed.
- H-15 — Files above 1,000 rows fail, but bulk import is planned for next semester and is outside this showcase.
- H-02 — “Registar Office” is misspelled, but users can still sign in and the full budget is allocated.

Keep these five entries out of the CSPC README. Only verified deferred CSPC defects belong there.

## CSPC defect review

The [three open findings](defect-log.md) concern build 7dedf11. These are proposed engineering estimates including retesting. They are separate from the exercise budget above. No work hours or approvals have been recorded.

| Order | Issue | Severity | Priority | Hours | Running hours | Decision and retest |
| --- | --- | --- | --- | ---: | ---: | --- |
| 1 | DEF-001 | Minor | P2 | 3 | 3 | Plan for this sprint. Confirm the reporter policy and restore review and rejection on owned reports. Verify unrelated students still cannot review. |
| 2 | DEF-002 | Minor | P2 | 2 | 5 | Plan after DEF-001 because approval shares the ownership check. Verify claim status, item status and contact visibility. |
| 3 | DEF-003 | Minor | P3 | 1 | 6 | Schedule after the claim issues. Move setup SQL into a model and check setup on a clean database. |

Admin review provides a workaround for both claim failures. The setup script still works. No CSPC finding is currently Critical or P1. Assignment and scheduling remain open.

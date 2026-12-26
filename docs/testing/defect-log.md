# CSPC defect log

All three findings remain open and unassigned. Estimates in the [triage plan](triage.md) are proposals. No fixes or retests are recorded.

| ID | Title | Severity | Priority | Status | Assigned |
| --- | --- | --- | --- | --- | --- |
| DEF-003 | Admin setup contains SQL outside models | Minor | P3 | Open | Unassigned |
| DEF-002 | Student reporter cannot approve a claim on their own report | Minor | P2 | Open | Unassigned |
| DEF-001 | Student reporter cannot review or reject a claim on their own report | Minor | P2 | Open | Unassigned |

## DEF-003

```text
ID           DEF-003
Title        Admin setup contains SQL outside models
Found by     Codex source review, 2026-12-26      Test case   TC-19 (19.5)
Build        commit 7dedf11, local dev
Environment  Windows 11, Node.js, source inspection
STEPS TO REPRODUCE
1. Inspect scripts/create-admin.js at lines 36, 40 and 46.
2. Compare the query locations with the model-only SQL rule in PDF section 4.
ACTUAL       The setup script directly selects, updates and inserts user records.
EXPECTED     SQL resides in models. The script calls model functions.
Severity     Minor (maintenance issue, setup still works)
Priority     P3 (no observed impact on the showcase flow)
Traces to    NFR-06 (provisional), TC-19.5
Evidence     docs/evidence/TC-18-19-source.txt
Assigned     Unassigned
Status       Open
Retest       Pending
```

[Source evidence](../evidence/TC-18-19-source.txt)

## DEF-002

```text
ID           DEF-002
Title        Student reporter cannot approve a claim on their own report
Found by     S1 tester, 2026-12-26               Test case   TC-16 (16.4)
Build        commit 7dedf11, local dev, localhost:3011
Environment  Chrome 159.0.8154.113, Windows 11 build 26300
STEPS TO REPRODUCE
1. As S1 (student), submit Found, Kiwi Cap, Blue fabric cap, Clothing,
   Lab East, 2026-12-26, no photo at /report. Original item ID 9.
2. As S2 (student), submit "My initials ZZ are inside the cap." at
   /claims/new/9. Confirm pending claim 4.
3. As S1, open /items/9 and look for the claim proof and Approve action.
ACTUAL       The page says an administrator verifies claims. No proof or
             Approve button appears. Claim 4 remains pending and item 9 Found.
EXPECTED     S1 can approve the claim. S2 sees Approved and the item
             automatically changes to Claimed or Returned.
Severity     Minor (admin approval provides a workaround, verified in 16.1)
Priority     P2 (restore the required reporter workflow this sprint)
Traces to    FR-06 and FR-09 (provisional), PDF Use Case 3, TC-16.4.
             Related to DEF-001. Approval was blocked before status changes.
Evidence     docs/evidence/TC-16-4-reporter.png
Assigned     Unassigned
Status       Open
Retest       Pending
```

[Reporter view](../evidence/TC-16-4-reporter.png), [Before](../evidence/TC-16-4-pending.txt), [After](../evidence/TC-16-4-after.txt)

## DEF-001

```text
ID           DEF-001
Title        Student reporter cannot review or reject a claim on their own report
Found by     S1 tester, 2026-12-26               Test case   TC-16 (16.3)
Build        commit 7dedf11, local dev, localhost:3011
Environment  Chrome 159.0.8154.113, Windows 11 build 26300
STEPS TO REPRODUCE
1. As S1 (student), open /report and submit Found, Ruby Cap, Blue fabric cap,
   Clothing, Lab East, 2026-12-26, no photo. The original report ID is 8.
2. As S2 (student) in a separate window, open /claims/new/8 and submit
   "My initials ZZ are inside the cap." Confirm the pending claim (ID 3).
3. As S1, open /items/8 and look for the proof and Reject action.
ACTUAL       S1 sees "Claims on your report are verified by an administrator."
             No proof or Reject button appears. Claim 3 remains pending in MySQL.
EXPECTED     The reporter can read the proof and reject the claim. S2 then
             sees Rejected in My Claims and the cap stays Found.
Severity     Minor (admin review provides a workaround, verified in 16.2)
Priority     P2 (address the required reporter workflow this sprint)
Traces to    FR-06 (provisional), PDF sections 3 and 5, Use Case 3, TC-16.3
Evidence     docs/evidence/TC-16-3-reporter.png and docs/evidence/TC-16-3-pending.txt
Assigned     Unassigned
Status       Open
Retest       Pending
```

[Reporter screenshot](../evidence/TC-16-3-reporter.png) · [Claim and ownership](../evidence/TC-16-3-pending.txt)

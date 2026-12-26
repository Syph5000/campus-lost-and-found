# CCIT 106 · Lab 1.1 | CSPC Lost and Found

**Individual submission prepared for review · 26 December 2026 · Tested build 7dedf11**

[Cases and requirements](test-cases.md) · [Defect log](defect-log.md) · [Triage](triage.md) · [AI development log](ai-assisted-development-log.md) · [Run guide and recap](manual-guide.md)

| Outcome | Cases | Count |
| --- | --- | ---: |
| Pass | TC-01 through TC-15, TC-17 and TC-18 | 17 |
| Fail | TC-16 and TC-19 | 2 |
| Incomplete manual verification | TC-20 | 1 |
| Total | TC-01 through TC-20 | 20 |

The suite maps 15 locally identified Must requirements and covers functional, boundary, negative, security and accessibility testing. Decimal numbers refer to checks within the 20 cases. The requirement IDs and retrospective AI attribution have not received independent review.

## Findings

TC-16 exposed two failures in the reporter workflow. The student reporter could neither review and reject a pending claim nor approve it. Administrators could perform both actions. TC-19 failed the model-only SQL requirement because the admin setup script contains queries. The three defects remain open. None is classified Critical or P1.

## Evidence and limitations

- **TC-12** relies on a reported keyboard-only pass on another device. The local tester used a mouse for the date. The [keyboard log](../evidence/TC-12-keyboard.txt) covers a separate automated run.
- **TC-18** includes manual [HTTP 400](../evidence/TC-18-report-400.png) and [HTTP 429](../evidence/TC-18-login-limit.png) captures. The [isolated log](../evidence/TC-17-19-http.txt) supplies the separate database and request checks.
- **TC-19** includes desktop and mobile screenshots and a mobile item detail view. The [viewport measurements](../evidence/TC-19-layout.txt) cover both sizes. The desktop item link, complete navigation and footer checks, restart persistence and startup lack full manual confirmation. The source finding determines the failure.
- **TC-20** includes manual checks for registration errors, edited field lengths, a short claim, a missing date and an invalid image on edit. The [139 automated trials](../evidence/TC-20-verified.txt) cover the input matrix and additional checks. The manual run did not cover every variant or confirm invalid image rejection during creation.

## Submission status

No independent pull request review or Classroom submission is documented in this report. The course requires a reviewed documentation pull request and the [repository link](https://github.com/Syph5000/campus-lost-and-found) in Classroom.

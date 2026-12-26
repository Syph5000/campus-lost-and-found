# Lab 1.2 mutation check

On 26 December 2026, each experiment ran the same 16 tests with one change in a temporary copy of the application. Each run rebuilt the dedicated test database. Each change was undone before the next experiment. The screenshots show the saved Vitest output rendered in a browser with failure lines highlighted. The adjacent plain-text logs contain the full output.

| ID | Temporary change | Named test that caught it | Observed failure | Evidence |
| --- | --- | --- | --- | --- |
| M1 | In utils/validators.js, lower the item name minimum from 3 to 2. | TC-10/11/20 title length 2 and TC-18 invalid report retains Pe and saves nothing | Pe was accepted. The validator returned no errors and the route returned 303 instead of 400. Two failures. | [Screenshot](../evidence/L12-M1.png) · [Log](../evidence/L12-M1.txt) |
| M2 | In middleware/auth.js, invert the owner comparison in isOwnerOrAdmin. | TC-07 another student cannot edit report 7 and TC-14 owner can open the edit form for report 7 | The non-owner got 200 instead of 403. The owner got 403 instead of 200. Two failures. | [Screenshot](../evidence/L12-M2.png) · [Log](../evidence/L12-M2.txt) |
| M3 | In routes/admin.js, include the student role in the dashboard access rule. | TC-17 a student cannot open the admin dashboard | A student got 200 instead of 403. One failure. | [Screenshot](../evidence/L12-M3.png) · [Log](../evidence/L12-M3.txt) |

The public item page is intentionally readable. The protected edit page tests ownership where the app enforces it. All three experiments produced the expected failures. The unchanged suite then [passed twice](test-run.txt).

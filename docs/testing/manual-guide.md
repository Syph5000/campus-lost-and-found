# Run Lab 1.1 locally

## 1. Prepare a clean lab

1. For a group run, rotate the test lead, developer and recorder weekly. Record the build with `git rev-parse --short HEAD`, the date, browser version and OS.
2. Open PowerShell in CSPC-Lost-and-Found-System. Start your local MySQL service. Check that the existing .env points to local MySQL and has a SESSION_SECRET at least 32 characters long. Keep credentials off screen. Dependencies are already present in this checkout. On a fresh clone use `npm ci`.
3. In MySQL Workbench check that `campus_lost_found_lab11` is unused. Open db/schema.sql in a new SQL tab. In the tab only, replace **both** occurrences of campus_lost_found with campus_lost_found_lab11. Check CREATE DATABASE and USE before running the script. Leave the original file unchanged. If that lab name already exists, choose a new unused name throughout.
4. In the same PowerShell window use the commands below. They override the database for this process without editing .env. Check for a successful database connection before continuing.

```powershell
$env:DB_NAME = 'campus_lost_found_lab11'
$env:PORT = '3011'
$env:NODE_ENV = 'development'
npm start
```

5. Open http://localhost:3011/register in a normal window. Open a private window for S2. For A1 use another browser or sign out of S1 first. Two private tabs can share one login. Press F12, choose Network and enable Preserve log. Open [test-cases.md](test-cases.md) alongside the browser.
6. Use Paint to save two solid 100×100 pixel PNG squares, blue.png (#0000FF) and red.png (#FF0000). In a separate folder save a plain text file containing only Lab as bad.png using Save as type All files. These are inputs. Keep them outside evidence.

## 2. Start with TC-01

1. Confirm the lab users table is empty. Register Lab Alpha, LAB-001, s1@example.test, LabPass9 in both boxes. Check for a role selector and record any unexpected option. Submit once.
2. Note the destination and inspect the registration POST in Network. In MySQL use the first two statements below. Record exactly what you see for TC-01 before continuing.
3. Register S2 and A1 through the same page using the account table. Promote only the invented A1 using the last two statements below, after confirming the active database. Sign in through /login?as=admin for A1 and /login?as=student for students.

```sql
USE campus_lost_found_lab11;
SELECT id, email, role FROM users ORDER BY id;
UPDATE users SET role = 'admin'
WHERE email = 'a1@example.test' AND student_id = 'LAB-003' AND role = 'student';
SELECT id, email, role FROM users ORDER BY id;
```

## 3. Run the 20 cases

- For a fresh run, do TC-01 through TC-05, then TC-13 while L, F and U are the only reports. Save a private baseline export of this lab database with structure and data, without CREATE SCHEMA, credentials or sessions. Keep the export outside Git and evidence.
- Run TC-06 through TC-12. Give TC-07 and the actual L ID to a teammate who did not write it. Let them try without hints and revise any unclear steps.
- For the current run, keep the existing evidence. TC-12 includes a reported keyboard-only result from a separate device. Attach direct evidence from the separate keyboard-only run if available. If a repeat is needed, use a fresh title and record it. TC-13 already has evidence from the three-report stage.
- TC-14 uses the umbrella (U), which has the blue photo. As S1 replace it with red.png, then remove that photo. Keep evidence of each save.
- For TC-15 submit P on the cap (F) as S2. Capture Pending. For TC-16 prepare R, J and K separately using the data key. Register and promote A1 as described above if needed. Record each decision independently. If the reporter has no review controls, document the missing action against the PDF.
- Run TC-17 with A1 and S2 in separate windows. Check S2 has returned to student before proceeding. Run the login limit check last in TC-18. For TC-19 restart only the test server with the same lab settings.
- For TC-20 use isolated copies of the baseline. If no earlier export exists, prepare a fresh lab schema with the three accounts and L, F and U only. Follow section 1 with a new unused database name. For each fresh copy check the export for USE statements or explicit database names before importing into an unused schema. Set DB_NAME to that copy and restart. Never overwrite existing data. Reuse a copy only for read-only trials or verified unchanged data. For each field, record A–H separately, using evidence names such as TC-20-01-A.png.
- Record any blocker in Actual and leave Result blank until you can complete the check. A confirmed failure gets a DEF report immediately. Each group needs evidence for all checks before a Pass.

## 4. Verify without showing secrets

For TC-17 compare the two counts with the dashboard. For check 18.2 check the hash call in controllers/authController.js and run the last query. Capture only the two boolean values.

```sql
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM items;
SELECT LEFT(password,4) IN ('$2a$', '$2b$', '$2y$') AND CHAR_LENGTH(password)=60 AS bcrypt_shape,
       BINARY password = BINARY 'LabPass9' AS plaintext_match
FROM users WHERE email='s1@example.test';
```

For check 18.3 use the editor to check hidden inputs without displaying token values. For checks 18.6 and 19.5 use global search for SELECT, INSERT, UPDATE and DELETE in project JavaScript, excluding dependencies. Inspect each query and parameter list. For check 19.6 run these commands. The first should show an ignore rule and the other two should print no paths or commits.

```powershell
git check-ignore -v .env
git ls-files -- .env
git log --all --oneline -- .env
```

## 5. Record every run

1. For status codes select the original request in Network and read Headers → General → Status Code. A redirect may end on a page with a different code. Crop away cookies, tokens, passwords, personal data and unrelated windows.
2. Capture real evidence with Win+Shift+S. Save under docs/evidence/ using names such as TC-07-cross-account.png or TC-20-01-A.png. For code checks capture relevant source or safe command output. Use separate files for each input and retest. Link every file from Evidence, for example `[screen](../evidence/TC-07-cross-account.png)`.
3. In Actual record the observed status, message, record ID and saved state as relevant. Use Pass only if the complete expectation matches. For a failure enter Fail → DEF-nnn using the assigned number. Add a summary row and full report to [defect-log.md](defect-log.md) and retain the original evidence.
4. Order real defects by impact and urgency with running hours. Handle every Critical or P1 on its own fix/DEF-nnn-short-title branch and reviewed pull request with its ID in the description. Once an approved fix has merged, repeat the original steps on that build. On success keep the initial evidence, append the retest evidence, use Pass (retest) and Fixed (commit), and record tester and date. Keep failed retests open. Give deferred issues a reason and include them in Laboratory 16 Known issues.
5. Before submission check every Must, confirmed AI feature, case result, screenshot and DEF link. Review [triage.md](triage.md) as a group. The lab calls for a reviewed documentation pull request and each member submitting the repository link in Classroom.

## Recap notes

- A mistaken belief that only administrators may review claims would be an error. A rule blocking a required reporter review would be a defect. A reporter being unable to reject a pending claim during a run would be a failure. TC-16 recorded the missing reporter controls in DEF-001 and DEF-002.
- A unit check tests title length in isolation. Integration checks that submitting a report saves it in MySQL. System testing follows a report through approval. Acceptance testing asks the group’s intended users to check that the recovery process meets their needs.
- Requirement links show why a case exists and reveal uncovered requirements.
- A typo in a showcase heading could be trivial but urgent if it displays the wrong school name. This is a hypothetical example.
- A reproducible report identifies the build, browser, role, starting record, exact steps, expected and actual behavior and evidence.
- Writing expectations from the requirement helps catch a misunderstanding repeated in AI-generated code.

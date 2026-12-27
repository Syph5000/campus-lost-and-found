# Lab 1.2 · Automated tests and code inspection

The suite uses Vitest, Supertest and MySQL. Development setup remains in the [project README](../../README.md). Node 24.20.0 was used for the recorded run.

## Repeat the test run

1. Run `npm ci`. Create an empty local MySQL database named `campus_lost_found_test` with utf8mb4. Use a local test user with table creation, drop, index, references and data access privileges limited to that database.
2. Copy `.env.test.example` to `.env.test` and set the local credentials and a test-only session secret of at least 32 characters. Keep that file private. The default development database is never a valid test target.
3. Run `npm test -- --reporter=verbose` twice. Each run drops and rebuilds claims, items and users **in the test database**. Use `npm run test:watch` during development.
4. Use `npm start` with normal application settings for manual startup. The server reads PORT. The Express app can be imported independently. GET /health returns HTTP 200 with a status of ok.

The reset script checks the configured name and the active database before dropping tables. It imports just three CREATE TABLE statements from db/schema.sql. The development CREATE DATABASE and USE commands are excluded. The test runner uses a single worker at a time. Seeded report 7 belongs to student 1 and report 12 belongs to student 2.

## Local setup note

During setup, MariaDB reported a corrupt permissions index while granting access to a new test account. The recorded runs used the existing local account with the dedicated test database. The reset script rejected a non-test database name in a separate negative check. No permissions table repair was attempted.

## Current results

[Two final runs](remediation-runs.txt) passed 30 tests each, with 14 validation tests and 16 route or integration cases. See the [coverage map](lab12-coverage.md) and [inspection tracker](inspection-tracker.md).

## Original results

[Two consecutive runs](test-run.txt) passed all 16 tests. The startup smoke check used the test database on a temporary application port. The health check, student login and My Reports succeeded. [Three mutations](mutation-check.md) were caught. These results predate the inspection changes. See the [inspection tracker](inspection-tracker.md).

| Lab 1.1 basis | Automated coverage |
| --- | --- |
| TC-09, TC-10, TC-11, TC-18, TC-20 | Ten unit tests cover title lengths 2, 3, 150 and 151, blank titles, apostrophes and trimming, short description, short location, missing date and short ownership proof. |
| TC-14 | Owner reads the edit form for item 7. |
| TC-04 | Valid multipart submission redirects with 303 to My Reports and inserts one lost item. Lab 1.2 requires 303 after a successful POST. |
| TC-18 | Invalid submission retains Pe, shows the minimum length error, returns 400 and creates no row. |
| TC-18 | Anonymous request for the report form redirects to login. |
| TC-07 | A second student receives 403 on the protected edit page. |
| TC-17 | A student receives 403 on the administrator dashboard. |

### Initial inspection regression coverage

IN-01 and IN-02 map the administrator-only deletion rule in [the item controller](../../controllers/itemController.js) to [route authorization](../../routes/items.js) and [five route tests](../../tests/routes.test.js). Student owners and other students receive 403. Administrators retain open reports and can delete claimed or returned reports. Each test checks database state. [Two subsequent runs](inspection-runs.txt) passed all 21 tests each.

The login helper keeps the session cookie and obtains genuine CSRF tokens from each form. The app keeps its existing validation messages and HTTP 400 for invalid reports. The [earlier manual results](review.md) refer to their original build. Automated passes do not replace incomplete manual evidence.

## Remaining coursework

Complete the walkthrough and counterpart inspection, send the outgoing report and obtain a reviewed merge. Confirm the Week 13 heuristic, accessibility and inclusive design evidence for the combined rubric. The Lab 1.1 testing documents are already present.

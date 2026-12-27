# Lab 1.2 | Report creation and editing

**Presenter notes · 15 minutes · Build 061fbb6**
This is a rehearsal guide. Record the actual discussion in the [walkthrough record](inspection-tracker.md#walkthrough-of-this-project). Keep proposed fixes for a separate discussion.

## 0–3 minutes · Who can open a report?

Open [the item routes](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/routes/items.js#L14-L27). Ask the reader to follow the routes for browsing, reporting and editing.

“Anyone can browse items and read a public item page. Creating a report requires a signed-in account. Reading the edit form also requires permission to manage that specific report. This is why our cross-account test opens the edit page.”

**Ask** — What should happen if a guest opens the report form?
**Expected** — The app redirects the guest to login. A signed-in student trying to edit another student's report receives HTTP 403.

## 3–6 minutes · Follow the form submission

Open [reportSubmit](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/controllers/itemController.js#L109-L142) and [the validator](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/utils/validators.js#L107-L153).

“The report form can carry a photo, so the upload middleware reads the multipart fields before the CSRF check. The controller validates the form. For a two-character title like Pe, it returns HTTP 400 and keeps the entered text. The invalid submission ends before the database insert.”

**Ask** — What proves that a rejected title did not create a record?
**Expected** — The TC-18 route test checks the response and queries the test database for Pe. It expects zero rows.

## 6–9 minutes · Follow the saved record

Open [create and listByUser](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/models/itemModel.js#L79-L101).

“The controller takes the reporting user’s ID from the session. The model sends the item fields as bound parameters. A new lost report starts with lost status. The controller then returns HTTP 303 to My Reports. That page lists the current user's records.”

**Ask** — What does the valid submission test check besides the redirect?
**Expected** — Exactly one matching row exists, owned by student 1 and marked lost.

## 9–12 minutes · Compare the two students

Open [loadManagedItem and editForm](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/controllers/itemController.js#L163-L200), then [the update query](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/models/itemModel.js#L103-L112).

“In our test database, student 1 owns item 7. The owner may open its edit form. Student 2 cannot. The controller checks the manager and open status again on submission. The update query leaves the report type and status unchanged.”

**Ask** — Which parts did the six route tests actually exercise?
**Expected** — They checked access to the edit form. The update query and edit submission were read during preparation and are outside those six route tests.

## 12–15 minutes · Review evidence and record questions

Open the [route tests](https://github.com/Syph5000/campus-lost-and-found/blob/061fbb69a483e037b4e3866780b5698ce48c6c3a/tests/routes.test.js), [two passing runs](test-run.txt) and [mutation log](mutation-check.md). Ask the reader to explain why the owner and non-owner tests both failed when the ownership comparison was reversed. Invite questions, record observed behavior and note any unresolved questions. Do not count this guide as attendance or evidence of a meeting.

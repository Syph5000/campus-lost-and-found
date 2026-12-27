# Lab 1.2 source code inspection

**Preparation only, 27 December 2026.** Project Hanap source snapshot received. No counterpart code was executed. The live walkthrough, inspection, report exchange and incoming findings remain pending.

## Walkthrough of this project

Use the [15-minute walkthrough guide](walkthrough.md) for routes/items.js, controllers/itemController.js and models/itemModel.js at commit 061fbb6.

| Session record | Actual details |
| --- | --- |
| Date and duration | Pending |
| Presenter and attendees | Pending |
| Questions and observations | Pending |
| Follow-up items | Pending |

## Counterpart inspection

| Session record | Actual details |
| --- | --- |
| Repository URL and commit hash | [Project Hanap](https://github.com/veirubyte/projecthanap_ptappdev) at [90b312bcc4dbc6f71cca49c91b85c6cd40d588b5](https://github.com/veirubyte/projecthanap_ptappdev/commit/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5) |
| Preparation scope | Item routes, dashboard and report controllers, report model, requirements and test references |
| Date and actual duration | Pending |
| Author from counterpart group | Pending |
| Reader | Pending |
| Inspector | Pending |
| Recorder | Pending |
| Moderator | Pending |

### Reading notes for the session

- **Lost report creation.** Start with FR-06 in [docs/REQUIREMENTS.md:43](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/docs/REQUIREMENTS.md#L43). Follow POST /items/report from [routes/itemRoutes.js:22](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/routes/itemRoutes.js#L22) to [controllers/itemController.js:472-541](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/controllers/itemController.js#L472-L541) and [models/itemReportModel.js:139](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/models/itemReportModel.js#L139). Ask the reader to trace the title, category, description, last seen location and loss date to the saved record.
- **Test evidence.** [tests/test_system_audit_fixes.js:885-931](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/tests/test_system_audit_fixes.js#L885-L931) exercises repeated submissions with a replacement model function. Ask which test verifies all five fields after persistence.
- **Documentation question.** [README.md:212](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/README.md#L212) describes four suites. [package.json:9](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/package.json#L9) chains eleven scripts. Ask how those scripts map to the four suites and which run supports the reported 61 cases. The counts alone do not establish a failed test.

### Agenda

Planned duration is 35 minutes. The inspector can also moderate in a three-member team. The reader paraphrases each route and model. The inspector checks every line. Record findings without proposing fixes during the session.

| Item | Check | Evidence or finding |
| --- | --- | --- |
| 1 | SQL parameters | Pending |
| 2 | Escaped output of user values | Pending |
| 3 | Server validation of inputs | Pending |
| 4 | Roles and record ownership | Pending |
| 5 | Error handling and safe user messages | Pending |
| 6 | Source and history free of credentials | Pending |
| 7 | Clear names and no dead code | Pending |
| 8 | Short functions with one responsibility | See candidate A below |
| 9 | AI-assisted sections identified and tested | Pending |
| 10 | Requirements mapped to code and tests | FR-06 traced to code. Full test mapping awaits the author. |

## Candidate A for discussion

**Checklist 8, proposed severity Minor.** [controllers/itemController.js:275-409](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/controllers/itemController.js#L275-L409) spans 135 lines. The same showDashboard function renders the results view at line 306, coordinates several data sources at line 342, builds category counts at line 360 and renders the dashboard at line 385. A reader must follow both rendering paths to determine which data each page receives. This is a maintainability observation. No runtime failure was observed or claimed.

## Findings in the counterpart project

Add one row per observation. Link to the reviewed commit and exact lines. Redact private data from evidence. Keep solutions outside this report.

| Finding ID | File and line | Checklist item | Severity | Description | Evidence |
| --- | --- | --- | --- | --- | --- |

**Counts** — Critical, Major, Minor and Trivial totals are pending inspection.
**Recommendation** — Pending. Select Accept, Accept after fixes or Re-inspect after the session.

## Report exchange

| Record | Status |
| --- | --- |
| Report sent to counterpart and date | Pending |
| Report received and date | Pending |

## Findings received about our project

Open one GitHub issue per received finding. Start each title with the supplied finding ID and apply the `inspection` label. Keep the receiving group's IDs separate from Lab 1.1 defect numbers.

| Received finding ID | Affected file and line | Severity | Issue URL |
| --- | --- | --- | --- |

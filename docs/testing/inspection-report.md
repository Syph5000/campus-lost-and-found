# Project Hanap ? Lab 1.2 inspection report

**Recommendation ? Accept after fixes.** The reviewed lost-item flow omits one required field. The dashboard also combines several responsibilities. Severity totals are 0 Critical, 1 Major, 1 Minor and 0 Trivial.

**Snapshot** [Project Hanap](https://github.com/veirubyte/projecthanap_ptappdev) at [90b312bcc4dbc6f71cca49c91b85c6cd40d588b5](https://github.com/veirubyte/projecthanap_ptappdev/commit/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5), reviewed 27 December 2026.
**Method** Codex performed a static source review for the Campus Lost and Found team. No counterpart software was executed. These findings apply to the linked snapshot.
**Session record** No live session was verified. Duration, counterpart author, reader, inspector, recorder and moderator remain unconfirmed.

## Findings

| ID | File and line | Checklist | Severity | Observation | Evidence |
| --- | --- | --- | --- | --- | --- |
| PH-01 | [controllers/itemController.js:541?544](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/controllers/itemController.js#L541-L544) | j ? Requirements | Major | FR-06 calls for an estimated loss date. The creation flow carries title, category, description and last seen location, but no estimated loss date. A user reporting a loss later cannot record when it occurred in a dedicated field. | [docs/REQUIREMENTS.md:43](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/docs/REQUIREMENTS.md#L43-L43) specifies all five fields. The [views/pages/reportItem.ejs:116?166](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/views/pages/reportItem.ejs#L116-L166) form and the insert columns at [models/itemReportModel.js:145?146](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/models/itemReportModel.js#L145-L146) omit the date. |
| PH-02 | [controllers/itemController.js:275?409](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/controllers/itemController.js#L275-L409) | h ? Function scope | Minor | The 135-line showDashboard function handles search results and the regular dashboard. A reader tracing category counts must distinguish which data reaches each view. | The results render at line 306 precedes data aggregation at 342, category counts at 360 and the dashboard render at 385. |

## Checklist and limits

| Check | Evidence from the reviewed sample |
| --- | --- |
| a ? SQL parameters | The report insert binds values using placeholders at model lines 145?146. |
| b ? Output escaping | Rendering of submitted values was outside the sample. |
| c ? Input validation | [controllers/itemController.js:483?494](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/controllers/itemController.js#L483-L494) checks report type and trims input. Boundary behavior was not tested. |
| d ? Permissions | The controller checks guest status for found reports at lines 478?482. Ownership and role behavior remain unverified. |
| e ? Error handling | Invalid report type triggers cleanup and a redirect with a message at lines 483?486. Database failure behavior remains unverified. |
| f ? Credentials | Source and history audit not performed. |
| g ? Naming and dead code | The controller passes itemName to the item_name column. Unused code was not assessed. |
| h ? Function scope | PH-02 above. |
| i ? AI-assisted sections | Authorship and corresponding tests remain unconfirmed. |
| j ? Traceability | FR-06 leads through [routes/itemRoutes.js:22](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/routes/itemRoutes.js#L22-L22) to PH-01. [tests/test_system_audit_fixes.js:885?931](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/tests/test_system_audit_fixes.js#L885-L931) checks duplicate submissions with a substituted model. It does not establish persistence of all five fields. |

## Question for the authors

Which run supports the 61 passing cases in [README.md:212](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/README.md#L212-L212)? The README groups them into four suites while [package.json:9](https://github.com/veirubyte/projecthanap_ptappdev/blob/90b312bcc4dbc6f71cca49c91b85c6cd40d588b5/package.json#L9-L9) invokes eleven scripts. Those counts can coexist. This is a clarification request and is excluded from the defect total.

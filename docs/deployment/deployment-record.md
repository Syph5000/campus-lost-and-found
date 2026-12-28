# Deployment record

**Render Free** https://campus-lost-and-found-eka1.onrender.com deployed 27 December 2026 at 22:47:26 PHT (25 seconds). PR #42 merged at d566808. Local npm ci and npm test passed 30 tests on Node 24.20.0. The portal loaded and both [HTTP checks](../evidence/render-http.txt) passed. Workbench connected over TLS and listed claims, items and users. Registration, reporting and claim approval confirmed application database access.

## Host checks

| Check | Plan and evidence needed |
| --- | --- |
| Availability through Week 18 | Confirm free quotas, account eligibility and course end date. |
| Reachable database | TiDB Cloud Starter with TLS. Claim approval and [session persistence across a Render restart](smoke-test.md#session-evidence) both passed. |
| Billing | Confirm free tiers at sign-up. Stop before adding paid resources. |
| Cold start | [Render Free](https://render.com/docs/free) sleeps after 15 idle minutes. Allow about a minute and measure the actual wake time. |
| Logs | Operator confirmed both Render startup messages, "Server running on port 10000" and "MySQL database connected successfully!" |
| HTTPS | The public portal and student sign-in worked over HTTPS. |
| Photos | Local uploads disappear on restart or redeploy. Use text-only reports. |

## Database setup

1. In [TiDB Cloud](https://tidbcloud.com/), choose **My TiDB > Create Resource > Starter**. Prefer Singapore if available. Confirm the free allowance.
2. Use **Connect** to configure MySQL Workbench privately. Select TCP/IP, port 4000, the full prefixed user name, and TLS with server identity verification and the provider CA. Keep connection details out of evidence.
3. On the new instance, run the following and make this schema the default in Workbench.

    CREATE DATABASE IF NOT EXISTS campus_lost_found CHARACTER SET utf8mb4;
    USE campus_lost_found;

4. Open [schema-tables-only.sql](../../db/schema-tables-only.sql) in that connection. Verify the active schema before executing. Run `SHOW TABLES;` and confirm claims, items and users. The app creates sessions on production startup. Never point tests at this database.

## Render setup

Create a Free Web Service from the group repository, branch main, Singapore if available. Set build to `npm ci`, start to `npm start`, health path to `/health`. Select Node 24. Set NODE_ENV to production, DB_PORT to 4000, DB_SSL to true and DB_NAME to the selected database. Copy DB_HOST, DB_USER and DB_PASSWORD privately from TiDB into Render. Generate a fresh random 48-byte hex SESSION_SECRET privately. Leave PORT to Render.

Check for "Server running on port" and "MySQL database connected successfully!" in Logs. A successful health response alone does not verify database connectivity.

## First administrator

Register a dedicated fictional account. Check the selected schema and identify exactly one intended student by ID, email and student ID. Replace NULL with that verified numeric ID before running the block. Verify exactly one row changed, then sign in again through the admin portal.

    SET @admin_id = NULL;
    UPDATE users SET role = 'admin' WHERE id = @admin_id AND role = 'student';
    SELECT ROW_COUNT() AS promoted;
    SELECT id, role FROM users WHERE id = @admin_id;

The [account lookup](../evidence/admin-before.png) returned one matching student, ID 1, before promotion. The [Workbench result](../evidence/admin-after.png) shows one row changed, zero warnings and the admin role for ID 1.

After promotion, the [Admin Dashboard](../evidence/admin-dashboard.png) showed one user and zero reports.

## Release log

27 December 2026, 22:47 PHT. First Render deployment of main at d566808 (PR #42, deployment portability). Syph5000 manages Render and TiDB Cloud. No earlier successful deployment was available for rollback. See the [smoke results](smoke-test.md).

- [TiDB tables in Workbench](../evidence/tidb-tables.png) shows claims, items and users.
- [Render deployment](../evidence/render-live.png) shows the live status and commit.
- [Public portal](../evidence/live-portal.png) shows the deployed entry page.

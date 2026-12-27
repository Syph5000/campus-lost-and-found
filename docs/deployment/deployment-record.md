# Deployment record

**Preparation only.** PR #42 merged at d566808. Local npm ci and npm test passed 30 tests on Node 24.20.0. No live release verified.

## Host checks

| Check | Plan and evidence needed |
| --- | --- |
| Availability through Week 18 | Confirm free quotas, account eligibility and course end date. |
| Reachable database | TiDB Cloud Starter with TLS. Verify claim approval and session persistence. |
| Billing | Confirm free tiers at sign-up. Stop before adding paid resources. |
| Cold start | [Render Free](https://render.com/docs/free) sleeps after 15 idle minutes. Allow about a minute and measure the actual wake time. |
| Logs | Render service > Logs. Check startup and database connectivity. |
| HTTPS | Verify the public HTTPS URL and secure login. |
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

## Release log

No deployment recorded yet. Record the date and time, operator, deployed main commit, service, public HTTPS URL, changes, schema result, [smoke results](smoke-test.md) and previous successful deploy for [rollback](turnover.md). Keep connection information private.

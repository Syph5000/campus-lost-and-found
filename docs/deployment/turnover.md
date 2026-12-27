# Campus Lost and Found turnover note

Prepared 27 December 2026 for the team taking over the lab. No live deployment or restore has been verified.

## Accounts and handover

GitHub repository owner: Syph5000. Render and TiDB owners are pending account creation. No custom domain is planned.

- [Render Hobby](https://render.com/docs/team-members) allows one member. For a free handover, the successor creates a replacement service in their workspace using the [deployment record](deployment-record.md). Arrange fresh credentials, verify the new URL, update the README and Classroom link, then retire the original service after approval. Never share logins.
- [TiDB Cloud](https://docs.pingcap.com/tidbcloud/manage-user-access/): organization name > Organization Settings > Users > Invite User. Assign the authorized successor the appropriate role. Verify access and ownership before removing any former owner.
- GitHub: grant repository access through Settings > Collaborators. A collaborator invitation alone does not transfer ownership.

## Secrets

Keep production settings in Render. To rotate database access, provision a replacement database credential privately, update the service Environment settings, redeploy and verify login and claims before revoking old access. Rotate SESSION_SECRET by replacing it with a new random value and redeploying. Expect users to sign in again. Keep it unchanged during restart testing.

## Recovery

Check host status, service Logs, /health, then database connectivity and TLS. Inspect only sanitized errors. A healthy HTTP endpoint does not confirm database connectivity. Free services sleep after 15 idle minutes and may need about a minute to wake.

For an application regression open the [Render service deploy history](https://render.com/docs/rollbacks), choose **Rollback** beside a working deploy, then **Rollback to this deploy**. Verify the smoke checks. Check auto-deploy settings before resuming releases. If no rollback is available, revert the faulty change through review and deploy the corrected main branch. Neither operation restores database data.

## Backups

Use a private MySQL client option file with verified TLS. Run outside the repository in an encrypted, access-restricted directory.

    mysqldump --defaults-extra-file=private.cnf --single-transaction --no-tablespaces --set-gtid-purged=OFF --ignore-table=campus_lost_found.sessions --result-file=lab-backup.sql campus_lost_found

Use a unique dated filename for each run. Verify a restore on a separate empty database before relying on the backup. Backup location and restore date remain unconfirmed. Session rows and uploaded photos are excluded.

## Known issues

[README known issues](../../README.md#known-issues) covers DEF-001 and DEF-002 (only admins can decide claims), DEF-003 (SQL in the admin setup script), and local photos lost on restart or redeploy. Omit photos from demonstrations.

## Next steps

1. Verify the cloud database and HTTPS deployment.
2. Run the claim and restart checks with fictional accounts.
3. Complete a restore rehearsal and the independent clean-clone test.

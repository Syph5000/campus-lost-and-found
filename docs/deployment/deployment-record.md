# Deployment record

## Host check (step 6)

| Check | Answer |
| --- | --- |
| Free use lasts until Week 18? | |
| Managed MySQL, or a database the host can reach? | |
| Sign-up works without a credit card we lack? | |
| Sleeps when idle? How long is the cold start? | |
| Readable logs? | |
| Automatic HTTPS? | |
| Does uploaded-file storage (public/uploads) survive a redeploy? If not, say so in Known issues | |

## Deployments

```
DEPLOYMENT  1
Date        <date, time>                 By   <name>
Commit      <hash> (main)
Target      <host> / <app name>
Changes     <issues or PRs included>
Schema      applied db/schema-tables-only.sql
Smoke       /health 200 - login OK - main task OK - privileged action OK - logout redirect OK
Rollback    <the host's command or steps to return to the previous release>
```

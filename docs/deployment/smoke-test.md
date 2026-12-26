# Smoke test of the live site

URL tested: `<https://your-app.example>`   Date: `<date, time>`   Tester: `<name>`
Save the terminal output as text and one screenshot per browser check in docs/evidence/. Use invented data only.

## Terminal checks (use curl.exe in PowerShell, because plain curl there is another command)

```
curl.exe -i https://your-app.example/health
curl.exe -i https://your-app.example/my-reports
```

| Check | Expected | Actual | Pass? |
| --- | --- | --- | --- |
| /health | Status 200 and {"status":"ok"} | | |
| /my-reports (protected page) | Status 302 with Location: /login | | |

## Browser checks

| Check | Expected | Evidence | Pass? |
| --- | --- | --- | --- |
| Register a fresh account at /register | "Account created! You can now sign in." and no error page | smoke-1-register.png | |
| Log in with it | Lands on the home page; My Reports and Logout are shown | smoke-2-login.png | |
| Main task: report a found item (title `Black umbrella`, location `Library`) | "Your report was submitted. Thank you for helping!" and the item is listed in My Reports | smoke-3-report.png | |
| Log in as the administrator; act on that record: a second student claims the item, the administrator approves | The claim shows approved in the second student's My Reports | smoke-4-admin.png | |
| Log out, then open /my-reports | Redirected to /login | smoke-5-logout.png | |
| Restart the app on the host, then reload a page | Still logged in (sessions are in MySQL) | smoke-6-restart.png | |

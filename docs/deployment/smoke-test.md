# Smoke test of the live site

**Pending live deployment.** Record the public HTTPS URL, deployed commit, date, time and tester before running checks.
Save the terminal output as text and one screenshot per browser check in docs/evidence/. Use invented data only.

## Terminal checks (use curl.exe in PowerShell, because plain curl there is another command)

```powershell
$site = (Read-Host "Public HTTPS service URL").TrimEnd("/")
curl.exe -sS -o - -w "\nHTTP %{http_code}\n" "$site/health"
curl.exe -sS -o NUL -w "HTTP %{http_code} redirect=%{redirect_url}\n" "$site/my-reports"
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
| Restart the app on the host, then reload My Reports in the same signed-in browser | Still logged in | smoke-6-restart.png | |

## Session evidence

Sign in immediately before the restart. Run `SELECT COUNT(*) FROM sessions;` in the selected lab schema and record the count only. Restart the Render service without changing its environment. Reload My Reports in the same browser before the 60-minute timeout. Capture the signed-in result with fictional data. A positive row count alone cannot show that the same login survived. Keep credentials, connection dialogs, cookies and session identifiers out of evidence.

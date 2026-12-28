# Smoke test of the live site

27 December 2026, 22:49 PHT. Codex ran signed-out curl.exe checks against https://campus-lost-and-found-eka1.onrender.com (Render commit d566808). [Results](../evidence/render-http.txt)
Save the terminal output as text and one screenshot per browser check in docs/evidence/. Use invented data only.

## Terminal checks (use curl.exe in PowerShell, because plain curl there is another command)

```powershell
$site = (Read-Host "Public HTTPS service URL").TrimEnd("/")
curl.exe -sS -o - -w "\nHTTP %{http_code}\n" "$site/health"
curl.exe -sS -o NUL -w "HTTP %{http_code} redirect=%{redirect_url}\n" "$site/my-reports"
```

| Check | Expected | Actual | Pass? |
| --- | --- | --- | --- |
| /health | Status 200 and {"status":"ok"} | HTTP 200 and {"status":"ok"} | Pass |
| /my-reports (protected page) | Status 302 with Location: /login | HTTP 302 to /login | Pass |

## Browser checks

| Check | Expected | Evidence | Pass? |
| --- | --- | --- | --- |
| Register a fresh account at /register | "Account created! You can now sign in." and no error page | [Registration confirmation](../evidence/smoke-1-register.png) | Pass |
| Sign in with the new student account | Lands on the home page; My Reports and Logout are shown | [Student homepage](../evidence/smoke-2-login.png) | Pass |
| Main task: report a found item (title `Black umbrella`, location `Library`) | "Your report was submitted. Thank you for helping!" and the item is listed in My Reports | [Submission confirmation](../evidence/smoke-3-report.png) | Pass |
| Log in as the administrator; act on that record: a second student claims the item, the administrator approves | The claim shows approved in the second student's My Reports | [Pending claim](../evidence/claim-pending.png), [administrator confirmation](../evidence/smoke-4-admin.png), and [claimant confirmation](../evidence/claim-approved.png) | Pass |
| Log out, then open /my-reports | Redirected to /login | [Edge sign-in page after logout](../evidence/smoke-5-logout.png) | Pass |
| Restart the app on the host, then reload My Reports in the same signed-in browser | Still logged in | [My Reports in Chrome Incognito](../evidence/smoke-6-restart.png) | Pass |

## Session evidence

The [Workbench count](../evidence/session-count.png) showed 24 stored session rows. The tester confirmed that after restarting the Render service, they reloaded My Reports in the same Chrome Incognito session without signing in again. The page showed the Black umbrella as Claimed and the Logout control.

Sign in immediately before the restart. Run `SELECT COUNT(*) FROM sessions;` in the selected lab schema and record the count only. Restart the Render service without changing its environment. Reload My Reports in the same browser before the 60-minute timeout. Capture the signed-in result with fictional data. A positive row count alone cannot show that the same login survived. Keep credentials, connection dialogs, cookies and session identifiers out of evidence.

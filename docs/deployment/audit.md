# Pre-deployment audit (save the real output in docs/deployment/audit.txt)

Run these in the project folder. Windows PowerShell has no grep, so the PowerShell form is given first; Git Bash users can use the second form. Paste the terminal output, unedited, into audit.txt.

PowerShell:
```
git log -p | Select-String -Pattern "password|secret|token|api[_-]?key" | Select-Object -First 10
npm audit --audit-level=high
npm ci --omit=dev; npm start
```

Git Bash:
```
git log -p | grep -iE "password|secret|token|api[_-]?key" | head
npm audit --audit-level=high
npm ci --omit=dev && npm start
```

It passes when: the history shows no real secret (a line such as `DB_PASSWORD=` with no value is fine, so is code that reads a password field); npm audit reports no high or critical findings (checked on this code: 0 vulnerabilities in production packages); and the app starts after a production-only install. For the last command the settings must exist: in `.env`, or set in the shell (`$env:NODE_ENV='production'` in PowerShell).
If a real secret appears: change that password or key first, tell your group, then remove it from history with git filter-repo. A new commit that deletes it does not remove it, and a secret in the history costs 15 points.
After the check run `npm install` again so your development tools come back.

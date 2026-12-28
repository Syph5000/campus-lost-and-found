# User guide - Campus Lost and Found

Organised by task. Use only invented data in screenshots (for example "Ana Reyes", "Black umbrella"). Add one screenshot under each task when you finish.

![Live portal with Administrator, Student and public browsing options](../evidence/live-portal.png)

## For students

### Sign in for the first time
You create an account so you can report items and submit claims.
1. Open the site and click **Student**.
2. Under the sign-in form click **Create a student account**.
3. Type your full name, student ID, email and a password with at least 8 characters, one letter and one number. Type the password again under **Confirm password**.
4. Click **Register**.

Expected: you see "Account created! You can now sign in." Then type your email and password and click **Login**.
![Registration confirmation](../evidence/smoke-1-register.png)

### Report a lost or found item
You tell the campus about something you lost or found.
1. Sign in and click **+ Report Item**.
2. Under **Report Type**, choose **I lost an item** or **I found an item**.
3. Fill in **Item Name**, **Description**, **Category**, **Location** and **Date Lost or Found**.
4. (Optional) Click **Choose File** and pick a JPG, PNG, WEBP or GIF photo up to 5 MB.
5. Click **Submit Report**.

Expected: "Your report was submitted. Thank you for helping!" and your report appears under **My Reports**.
![My Reports showing the Black umbrella found at the Library](../evidence/smoke-3-report.png)

### Find an item and claim it
You check whether someone found your belonging and ask to get it back.
1. Click **Browse Items**.
2. Type a word such as `wallet` in the search box and click **Search**. Use **Lost Items** or **Found Items** to narrow the list.
3. Click the item that looks like yours.
4. Click **Submit a Claim**.
5. In **Proof of ownership**, describe something only the owner would know (at least 10 characters).
6. Click **Submit Claim**.

Expected: "Your claim ticket was submitted." The claim shows as **pending** under **My Claims**. When an administrator approves it, the same card shows who to contact to collect the item.
![Black umbrella claim awaiting administrator review](../evidence/claim-pending.png)

### Change or close your report
1. Click **My Reports**, then your report.
2. Click **Edit report**, change the details and click **Save Changes**. Or click **Mark as returned** if the item is back with its owner.

Expected: a confirmation message; only open reports can be edited.

## For administrators

![Admin Dashboard with Overview, Reports and Users tabs](../evidence/admin-dashboard.png)

### Sign in as an administrator
1. On the first page click **Administrator**, then type your email and password.

Expected: you land on the dashboard at `/admin` with the totals of users and reports.

### Review a claim
1. Click **Admin** in the top bar, then the **Reports** tab, and open the item that has a claim.
2. Read the claimant's proof under **Claims**.
3. Click **Approve** or **Reject**.

Expected: "Claim approved." The item becomes **Claimed**, other pending claims on it are rejected, and the claimant sees the contact details.
![Approval confirmation and Claimed badge for the Black umbrella](../evidence/smoke-4-admin.png)

### Hand over the item and remove a finished report
1. Open the claimed item and click **Mark as returned** after the handover.
2. To clean up, click **Delete report** (only claimed or returned reports can be deleted).

### Give or remove administrator rights
1. Click **Admin** in the top bar, then the **Users** tab.
2. In the person's row click **Make admin** (or **Make student**) and confirm the question that appears.

Expected: the change applies on their next click. You cannot change your own role.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| "Invalid email or password." | Check both fields. After 5 wrong attempts sign-in is locked for 15 minutes. |
| "Too many failed sign-in attempts." | Wait for the time shown, then try again. |
| "This account is not an administrator account." | Use the **Student** door, or ask an administrator for access. |
| "Your form expired or was invalid." | Go back, refresh the page and send the form again. |
| "That file is not a valid image." | Choose a real JPG, PNG, WEBP or GIF file of 5 MB or less. |
| "You do not have permission to view this page." | The page is for administrators or for the owner of that report. |
| You are signed out unexpectedly | Sessions end after 60 minutes without activity. Sign in again. |

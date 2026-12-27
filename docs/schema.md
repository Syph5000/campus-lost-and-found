# Schema documentation

Retention describes current behavior. There is no documented scheduled account or report purge. Deleting a report removes its claims. Deleting a user removes their reports and claims. This is not an approved retention policy.

| Table.column | Type | Purpose | Required | Retention |
| --- | --- | --- | --- | --- |
| users.id | INT, auto | Primary key | Yes | Until account deletion |
| users.full_name | VARCHAR(100) | Name shown on reports and claims | Yes | Until account deletion |
| users.student_id | VARCHAR(50), unique | Student number; shown to administrators on claims | Yes (form) | Until account deletion |
| users.email | VARCHAR(100), unique | Login identity; contact shown to a claimant after approval | Yes | Until account deletion |
| users.password | VARCHAR(255) | bcrypt hash of the password, never the password | Yes | Until account deletion |
| users.role | ENUM('student','admin') | Decides what the user may do; changed only by an administrator or the create-admin script | Yes (default student) | Until account deletion |
| users.created_at | TIMESTAMP | When the account was made | Yes | Until account deletion |
| items.id | INT, auto | Primary key | Yes | While the report exists |
| items.user_id | INT, FK users.id, cascade delete | Who reported the item (owner) | Yes | While the report exists |
| items.title | VARCHAR(150) | Item name (3-150 characters) | Yes | While the report exists |
| items.description | TEXT | Identifying details (10-2000 characters) | Yes (form) | While the report exists |
| items.category | VARCHAR(100) | One of the fixed categories | Yes (form) | While the report exists |
| items.location | VARCHAR(255) | Where it was lost or found | Yes | While the report exists |
| items.date_lost_found | DATE | When it was lost or found | Yes | While the report exists |
| items.item_type | ENUM('lost','found') | Kind of report; cannot be edited | Yes | While the report exists |
| items.image | VARCHAR(255) | Path of the optional photo under public/uploads | No | Deleted with the report |
| items.status | ENUM('lost','found','claimed','returned') | Progress of the report | Yes | While the report exists |
| items.created_at | TIMESTAMP | When the report was filed | Yes | While the report exists |
| claims.id | INT, auto | Primary key | Yes | Until report or claimant deletion |
| claims.item_id | INT, FK items.id, cascade delete | The item being claimed | Yes | Until report or claimant deletion |
| claims.claimant_id | INT, FK users.id, cascade delete | Who is claiming | Yes | Until report or claimant deletion |
| claims.message | TEXT | Proof of ownership (10-1000 characters), seen by administrators and the claimant | Yes (form) | Until report or claimant deletion |
| claims.status | ENUM('pending','approved','rejected') | Result of the administrator's review | Yes (default pending) | Until report or claimant deletion |
| claims.created_at | TIMESTAMP | When the claim was filed | Yes | Until report or claimant deletion |
| sessions.* | created by express-mysql-session (production only) | Server-side login sessions | Automatic | Rolling 60-minute login expiry. Expired rows are cleaned up separately. |

# Schema documentation

Retention values are proposals: confirm them with your group and instructor.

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
| claims.id | INT, auto | Primary key | Yes | While the item exists |
| claims.item_id | INT, FK items.id, cascade delete | The item being claimed | Yes | While the item exists |
| claims.claimant_id | INT, FK users.id, cascade delete | Who is claiming | Yes | While the item exists |
| claims.message | TEXT | Proof of ownership (10-1000 characters), seen by administrators and the claimant | Yes (form) | While the item exists |
| claims.status | ENUM('pending','approved','rejected') | Result of the administrator's review | Yes (default pending) | While the item exists |
| claims.created_at | TIMESTAMP | When the claim was filed | Yes | While the item exists |
| sessions.* | created by express-mysql-session (production only) | Server-side login sessions | Automatic | Expires after 60 minutes of inactivity |

# Campus Lost and Found

A web system where CSPC students report lost and found belongings, browse and search reports, and submit claim tickets; administrators verify claims and manage reports and users.

**Repository:** https://github.com/Syph5000/campus-lost-and-found
**Live URL** https://campus-lost-and-found-eka1.onrender.com (Render Free, TiDB Cloud Starter). See the [deployment record](docs/deployment/deployment-record.md).

## Who uses it

| Role | What they do |
| --- | --- |
| Visitor (not signed in) | Browses and searches reports |
| Student | Registers, reports lost or found items with an optional photo, edits their own open reports, submits claim tickets, sees contact details after a claim is approved |
| Administrator | Everything a student does, plus the `/admin` area: dashboard, all reports, claim review (approve or reject), user list with promote/demote, deleting confirmed reports |

## Technology

Node.js 20+ - Express 5 - EJS views - MySQL (mysql2) - express-session with a MySQL session store in production - bcryptjs - multer (photo uploads) - Vitest and Supertest (tests).

## Set up from a clean clone

1. Install Node.js 24 LTS (tested with 24.20.0) and MySQL 8 or MariaDB 10.6+. Start the database. The test runner needs a newer runtime than the application minimum of Node 20.
2. `git clone https://github.com/Syph5000/campus-lost-and-found.git` then `cd campus-lost-and-found`
3. Run `npm ci` using the committed lockfile.
4. In MySQL Workbench, open a local connection. Choose **File > Open SQL Script**, select `db/schema.sql` and run it on the local development server. Use the [cloud procedure](docs/deployment/deployment-record.md) for TiDB.
5. Copy the example settings: `cp .env.example .env` (Windows: `copy .env.example .env`)
6. Open `.env`. Set `DB_USER` and `DB_PASSWORD` to your MySQL account. Set `SESSION_SECRET` to an independently generated local random value of at least 32 characters. Keep production settings separate.
7. Run `npm run dev` or `npm start`, open http://localhost:3000 and register at `/register`.
8. For local admin access, register a dedicated fictional account and follow the [first administrator procedure](docs/deployment/deployment-record.md#first-administrator) on your local development database.
8. `npm run dev` (or `npm start`) and open http://localhost:3000 . Students register at `/register`.

## Environment variables

| Variable | Meaning | Example |
| --- | --- | --- |
| `NODE_ENV` | `development`, `test` or `production`. Production turns on MySQL sessions and secure cookies | `production` |
| `PORT` | Port to listen on. Hosts set this themselves | `3000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL user | `campus_app` |
| `DB_PASSWORD` | MySQL password (secret) | *(blank in the example file)* |
| `DB_NAME` | Database name | `campus_lost_found` |
| `DB_SSL` | `true` when the database requires TLS | `false` |
| `SESSION_SECRET` | Signs login cookies, at least 32 characters (secret). The app refuses to start without it | *(generated)* |

## Database

Three tables, documented column by column in [docs/schema.md](docs/schema.md): `users`, `items` and `claims`. `db/schema.sql` creates them and can be re-run safely (`CREATE TABLE IF NOT EXISTS`). In production the session table `sessions` is created automatically by express-mysql-session.

## Routes

| Method and path | Who | Purpose |
| --- | --- | --- |
| GET `/health` | Anyone | `{"status":"ok"}` for the host and the smoke test |
| GET `/portal`, `/login`, `/register` | Visitor | Entry pages |
| POST `/register`, `/login` | Visitor | Create account, sign in |
| POST `/logout` | Signed in | End the session |
| GET `/`, `/items`, `/items/:id` | Anyone (`/` needs sign-in, otherwise goes to `/portal`) | Home, browse and search, report details |
| GET, POST `/report` | Signed in | Report an item (multipart, optional photo) |
| GET `/my-reports` | Signed in | Own reports and own claims |
| GET, POST `/items/:id/edit` | Owner or administrator | Edit an open report |
| POST `/items/:id/returned` | Owner or administrator | Mark returned |
| POST `/items/:id/delete` | Administrator | Delete a claimed or returned report |
| GET, POST `/claims/new/:id` | Signed in (not the reporter) | Submit a claim ticket |
| POST `/claims/:id/approve`, `/claims/:id/reject` | Administrator | Review a claim |
| GET `/admin`, `/admin/items`, `/admin/users` | Administrator | Dashboard, all reports, users |
| POST `/admin/users/:id/role` | Administrator | Promote or demote (not yourself) |

## Testing

Automated tests (Vitest and Supertest) use a separate local database, never the development or live one. One-time setup:

1. In MySQL create the test database: `CREATE DATABASE campus_lost_found_test CHARACTER SET utf8mb4;`
2. Create `.env.test` (it is git-ignored) with these lines, using your own MySQL user and password:
   `NODE_ENV=test`, `DB_HOST=localhost`, `DB_PORT=3306`, `DB_USER=...`, `DB_PASSWORD=...`, `DB_NAME=campus_lost_found_test`, and a `SESSION_SECRET=` of at least 32 characters.
3. Run `npm test`. The configuration refuses to run against any other database.

The suite and its limits are described in `docs/testing/automated-suite.md`. Manual test cases, the defect log, the triage and the evidence are in `docs/testing/` (start at `docs/testing/review.md`).

## Deployment

- **Target:** Render Free web service, branch `main`, TiDB Cloud Starter in Singapore if available. Use Node 24 and health path `/health`.
- **Build command:** `npm ci` - **Start command:** `npm start`
- **Environment:** Set `NODE_ENV=production`, `DB_PORT=4000`, `DB_SSL=true`, private TiDB settings and a new `SESSION_SECRET` in Render. Let Render supply `PORT`. See the [deployment record](docs/deployment/deployment-record.md).
- **Apply a schema change:** `mysql -h <host> -P <port> -u <user> -p <dbname> < db/schema-tables-only.sql` (the host already created the database, so the file has no CREATE DATABASE line) for new tables; for changed columns write an `ALTER TABLE` file in `db/` and run it the same way. Record it in the deployment record.
- **Read the logs:** the host's Logs page; open it before opening the site.
- **Roll back:** Follow the [turnover note](docs/deployment/turnover.md). Application rollback leaves database changes in place.
- **Uploaded photos:** saved in `public/uploads/` on the server's disk. Many free hosts erase that folder on every deploy; see Known issues.

## Known issues

Open findings from the manual test run (`docs/testing/defect-log.md`, build 7dedf11). Check each line against the log before you submit and update it if a defect is fixed.

- Reporter cannot reject a claim on their own report (DEF-001, Minor, P2). Only an administrator can review claims; an administrator can do it instead. The requirements document also allows the reporter to review.
- Reporter cannot approve a claim on their own report (DEF-002, Minor, P2). Same cause and same workaround.
- The admin setup script `scripts/create-admin.js` contains SQL instead of calling a model (DEF-003, Minor, P3). It works; it only breaks the "SQL only in models" rule.
- Administrator-only deletion of reports was fixed after the counterpart inspection (finding IN-01), so it is not a known issue any more.
- [Render Free](https://render.com/docs/free) sleeps after 15 idle minutes. Allow about a minute for a cold start. Uploaded photos are lost on restart or redeploy. Omit photos from the demo.
- The login lock-out counter is kept in memory, so it resets when the server restarts and is not shared between servers.

## AI-use disclosure

Taken from `docs/testing/ai-assisted-development-log.md` and `docs/testing/lab12-coverage.md`. The group must confirm this text before submission.

- ChatGPT helped with: the Node.js, Express, EJS and MySQL folder organisation and setup; the navbar, homepage, hero, cards, statistics and CSS; the student dashboard layout; the Reports and My Reports pages; and troubleshooting dependencies, MySQL connections and CSS conflicts. The developer adapted the suggestions to the requirements.
- Codex helped with: the Laboratory 1.1 test documentation, the Laboratory 1.2 automated test suite and inspection documents, and the changes made after the counterpart inspection (administrator-only deletion, bound query limits, password byte check, removed unused model functions, login and claim-review helpers). Tests are the check on that work; they do not show who wrote the code.
- Codex assisted with Lab 1.3 documentation and local verification. 
- Korics used Claude; the Lab 1.3 work included portability changes and the pre-deployment audit.
- Ludweegs used Claude to review the project and find errors.
- Rich used Claude and Codex. Claude helped review the repository, check the merged code, guide the database backup and restore test, and draft the backup note and pull request text.
## Licence

MIT - see `LICENSE`.

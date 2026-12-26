# Architecture

```
 Browser
    |  HTTP request (GET / POST, session cookie, CSRF token on every POST)
    v
 app.js - middleware, in order:
    static files -> body parsers (20 KB limit) -> session (MySQL store in production)
    -> per-request user refresh (role re-read from the database) -> CSRF check
    |
    v
 routes/*.js        URL -> controller function, plus requireLogin / requireRole / upload
    |
    v
 controllers/*.js   validate input (utils/validators.js), decide what to do, choose a view or redirect
    |        \
    |         `--> views/*.ejs   (escaped HTML back to the browser)
    v
 models/*.js        the ONLY place with SQL (all queries use ? placeholders)
    |
    v
 MySQL: users, items, claims (+ sessions in production)
```

## What belongs in each folder

`routes/` only connects a URL to a controller and attaches the middleware that guards it (login, role, upload). `controllers/` receives the request, checks the input with `utils/validators.js`, calls the models and decides between rendering a view and redirecting, but contains no SQL. `models/` holds every SQL statement in one place, so injection risks and database changes are reviewed in one folder. `views/` holds the EJS templates (admin pages in `views/admin/`) that escape every value they print. `middleware/` holds the code that runs before controllers: login and role checks, CSRF tokens and photo upload handling. `config/` holds the database pool and fixed lists (categories). `utils/` holds validation rules and the login lock-out counter. `public/` holds styles, images and uploaded photos. `db/` holds the schema. `scripts/` holds one-off commands such as creating an administrator. `tests/` holds the automated tests and the script that rebuilds the test database. `server.js` starts the app on `process.env.PORT`; `app.js` only builds and exports it, which is what lets the tests run without opening a port.

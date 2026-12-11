# Power Desk directory backend

## Files and compatibility

New directory-only classic SWA Functions endpoint (`route: directory`, GET/POST), pure validator/merger, independent mssql 11 pool, and admin-created SQL schema. Node 22-compatible syntax; no new dependencies. Existing `http.js`, `policy.js`, `store.js`, `cloud.js`, and `app.js` are unchanged. Existing `api/package.json` test glob includes `tests/server-directory*.js` automatically.

The current policy exposes `principal(headers, env)`, not `extractIdentity`. The endpoint uses `H.run` and hence the actual existing AAD/authenticated/corporate identity checks, then `Store.getState(identity)` and enabled registered admin identification before parsing/searching/responding. Each directory SQL transaction re-reads/locks authoritative state and re-identifies the admin. POST applies the same Origin host rule as H's existing PUT/DELETE guard via the directory helper because H does not currently guard POST.

SWA deployment must protect `/api/directory` (and all API routes) with `allowedRoles: ["authenticated"]`. Direct Functions origin must remain inaccessible. Header auth relies on SWA's trusted principal injection, not self-supplied HTTP headers. Configure existing `SQL_CONNECTION_STRING`, `PUBLIC_APP_HOST`, and `ADMIN_EMAIL`; existing optional `AAD_TENANT_ID` enforcement remains effective.

## GET /api/directory?q=&department=

Admin only. `q` is an optional string: empty/whitespace returns no users and `total: 0`; otherwise 1..80 characters. Optional exact department string, up to 256 characters. Unknown query fields and arrays are rejected. Search Name, NameEn, Email, Department with parameterized LIKE and escaped %, _, [, ], ~. Restrict to metadata's current BuildKey, sort Name then Email, return at most 50. `total` counts all matching rows before the 50 limit. Departments come from all nonempty current-build departments independently of the search/filter.

Response:

```json
{
  "source": {
    "name": "source name explicitly describing the SharePoint snapshot",
    "date": "2026-12-08",
    "importedAt": "UTC ISO timestamp",
    "buildKey": "current source build key",
    "total": 1093
  },
  "departments": [],
  "users": [
    {"id": 1, "name": "trusted source name", "nameEn": "", "email": "trusted corporate email", "department": "", "jobTitle": "", "registered": false}
  ],
  "total": 1,
  "version": 0
}
```

The illustration above is a contract, not a real employee. `registered` matches existing account email case-insensitively, including disabled accounts. No directory result contains Entra object IDs or inferred company fields. Metadata reports a dated snapshot, never live M365 status.

## POST /api/directory

Require JSON content type. All fields required, no additional fields:

- `directoryId`: positive SQL int, 1..2147483647.
- `buildKey`: nonempty string, up to 64 characters, no control characters.
- `version`: current state int, 0..2147483646.
- `role`: admin / office / engineer / viewer.
- `country`: SA / AE / KR.
- `viewScope`: all / SA / AE / KR.
- `scheduleGroup`: engineer / office.
- `weeklyCapacity`: finite number 0..168, fractions permitted.
- `showOnSchedule`: boolean.

No caller-controlled name, email, department, title, accountEnabled, Entra ID, company, or other profile/provenance fields. A serializable transaction locks state JSON/version, verifies the current enabled admin, checks version and current BuildKey, and fetches the directory ID from that same build. Duplicate email is 409, never a silent update. Also rejects generated account/person ID collisions. Generates account `directory-<ID>` and linked person `staff-directory-<ID>`, uses actual source profiles, account `source: directory`, enabled=true, person active, capacity/group/flags/country from validated administrative settings. Unsupported policy extras are not added. Directory ID/build/source provenance is recorded only in `PowerDeskAudit.Detail`.

Before persisting, `P.validateState(next)` and `P.identify(next, identity)` verify the complete state and continued admin access. Increment version by one, prepend/cap state log to 1000 like existing store, update state and append SQL audit atomically. Return existing `{state: P.project(next, me), version, me}` contract, HTTP 200.

Errors: 401 invalid/missing AAD identity; 403 unregistered/disabled/non-admin or forbidden Origin; 400 invalid request; 415 missing JSON content type; 404 missing/non-current directory row; 409 VERSION_CONFLICT, DIRECTORY_BUILD_CONFLICT, DIRECTORY_EMAIL_ALREADY_REGISTERED, DIRECTORY_ID_ALREADY_REGISTERED; 503 directory not imported/storage unavailable/version exhausted or sanitized unexpected service error. No credentials or database error text is returned.

## SQL/admin private import

Run `api/sql/directory.sql` with SQL admin, after existing schema. It creates DirectoryUsers (ID identity; case-insensitive unique Email; Name 150, NameEn 150, Department 256, JobTitle 256, BuildKey 64) and singleton DirectoryMeta (Id=1, BuildKey 64, SourceName 256, SourceDate date, ImportedAt datetime2 UTC, RowCount int). No runtime DDL and no staff payload in this repository.

Privately import the actual 1,093-record Hanwha Power SharePoint people-search snapshot dated 2026-12-08. Map `{n,en,d,e,t}` to Name, NameEn, Department, Email, JobTitle. Missing optional en/d/t becomes empty string. Validate nonblank/length-bounded names, no control characters, and unique case-insensitive corporate emails. Do not silently truncate, drop, invent IDs/company fields, or manufacture missing source values. Abort/reconcile the source if it does not fit the existing account policy.

Generate one stable nonempty BuildKey <=64, for example SHA-256 of privately normalized source. Parameterized private import only, not embedded SQL literals. Atomically commit exactly 1,093 current-build rows and metadata (RowCount=1093, source clearly named a SharePoint snapshot, SourceDate=2026-12-08, ImportedAt=SYSUTCDATETIME()). Lock metadata before users; if the importer touches application state too, order state -> metadata -> users. On later snapshots, preserve directory IDs by case-insensitive email, do not reseed/reuse IDs; removed rows may retain a noncurrent BuildKey. This prevents a stale client's directoryId from binding to another employee after refresh.

Runtime identity gets SELECT only on DirectoryUsers and DirectoryMeta. Preserve existing table DML permissions for PowerDeskState/Audit/Media, but do not grant directory DML or broad db_datawriter/db_ddladmin/db_owner. Parent owns SQL creation/import and Azure deployment; neither is performed by this backend task.

## Tests

`node --test tests/server-directory.js` or existing API `npm test`. Twenty dependency-free pure tests use only synthetic fixtures and cover strict fields/ranges/flags, query LIKE escaping, Origin, trusted-source merging, existing policy projection/validation, authorization, version/build conflicts, duplicate email and ID rejection, repeated registration, audit cap, and exhaustion.

During this guarded session, Node CLI module discovery was blocked by filesystem root realpath/EPERM. The same 20 test callbacks were executed against the actual modules in the REPL with a minimal equivalent assertion adapter: 20/20 passed. All new JS parsed successfully using Function compilation. Standard Node 22 test runner, actual SQL query execution and end-to-end deployment remain to be run by the parent/environment with normal module-loader access. No real employee data or SQL runtime credentials were used in tests.

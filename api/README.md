# Power Desk Azure Functions API

Node 22, traditional Functions programming model v3 (`function.json`), Functions host v4. `npm ci` after generating a reviewed lockfile, or `npm install` in `api`. Dependency: `mssql`. No external services were called during implementation. SQL connectivity, real SWA authentication and deployed handlers still require deployment tests.

## Mandatory trust boundary

Every `/api/state` and `/api/media/*` SWA route MUST use `allowedRoles: ["authenticated"]`. Use integrated SWA Functions, not a separately public Functions origin. A header is not a signed token: the API trusts `x-ms-client-principal` ONLY because SWA verifies authentication, strips/replaces client-supplied identity headers, and the direct backend origin cannot be reached. Do not expose these anonymous-trigger Functions directly. No fake headers, local identities, user-selected roles or browser M365 claims are accepted as authentication outside that boundary.

API requires principal `identityProvider = aad`, authenticated platform role, subject ID and a single consistent `@hanwha.com` email from `userDetails`/known claims. Application role comes exclusively from the enabled registered account in SQL, not principal roles. An account must have `accountEnabled: true`, and cannot have role `none`. Missing/disabled/unregistered accounts return 403. The clean seed contains only the default bootstrap administrator `sw.park89@hanwha.com`. There is no arbitrary corporate self-registration or fallback admin elevation.

### Environment

- `[필수] SQL_CONNECTION_STRING`: Azure SQL connection, stored as application secret. Never print it. Prefer encrypted connection and a restricted database-contained runtime user.
- `[필수] PUBLIC_APP_HOST`: exact public SWA hostname, without scheme/path. Browser PUT/DELETE origin must match. Missing value rejects browser mutations with Origin headers. Non-browser requests without Origin still require platform authentication.
- `ADMIN_EMAIL`: optional bootstrap administrator email, default `sw.park89@hanwha.com`; must be corporate. Changing it does not rewrite an initialized state or elevate an existing user.
- `AAD_TENANT_ID`: optional, only if trusted tenant claims are reliably present. If configured, absent/mismatching tenant claims fail closed. Default SWA principal often has no claims, so leave unset with default SWA AAD provider. Corporate domain + registered account is not equivalent to tenant pinning. For strict tenant restriction, configure approved tenant-scoped custom AAD platform authentication or a reliably forwarded tenant claim. Do not invent a tenant ID.

## SQL initialization

Run `sql/schema.sql` once as database administrator. The app performs no DDL. Tables: singleton JSON `PowerDeskState`, append-only `PowerDeskAudit`, binary `PowerDeskMedia`.

Minimum runtime grants:

```sql
GRANT SELECT, INSERT, UPDATE ON dbo.PowerDeskState TO [runtime_user];
GRANT INSERT ON dbo.PowerDeskAudit TO [runtime_user];
GRANT SELECT, INSERT, UPDATE, DELETE ON dbo.PowerDeskMedia TO [runtime_user];
```

First state read initializes schemaVersion 4, empty business arrays and holidays, defaults equivalent to `data.js`, one real enabled bootstrap admin, and version 0. No seed sample people, customers, schedules or guessed holidays. Role read defaults: office/engineer read all seven business screens and backup; access denied. Viewer dashboard only, all writes false. Office/engineer business write defaults enabled, matching frontend implicit write defaults.

Each GET/PUT/media operation is one SERIALIZABLE SQL transaction. Singleton state is read with UPDLOCK/HOLDLOCK; integer version prevents lost writes. SQL values are always bound parameters. Accepted state PUT and media mutations write an SQL audit record in the same transaction; failed transactions roll back. Audit stores actor/action/version and counts/change flags, not full business payload. Client log contents are ignored on commit; server regenerates up to 1,000 state display log entries. SQL audit is not truncated by the app.

## State contract

`GET /api/state`

```json
{"state":{"schemaVersion":4},"version":0,"me":{"accountId":"bootstrap-admin","role":"admin","email":"sw.park89@hanwha.com","name":"Power Desk 관리자","personId":null}}
```

The abbreviated example omits the arrays and permission maps actually returned. `personId` is null until an account-linked employee record exists.

`PUT /api/state`, `Content-Type: application/json`

```json
{"state":"complete state object from the last GET, with approved changes","version":0}
```

Returns the same GET contract with incremented version. The string above is explanatory, not a valid request: state must be the actual complete JSON object. On 409 `VERSION_CONFLICT`, GET again and reapply the user's intended changes; never blindly replay a stale full state. Every accepted PUT advances version, including unchanged submissions.

### Server authorization

- Admin receives full state and can perform full import, structural changes and deletion. At least one enabled admin must remain. The current writer must remain enabled for the response; self-disable during PUT rolls back.
- Nonadmin gets only rows permitted by screen read and their registered `viewScope`. `people.country` governs schedules, absences, field reports and capacity overrides. Explicit `row.country` governs contacts/changes/notices/holidays. Restricted-country accounts do not see untagged/global rows; tag records explicitly to share with a country. This is conservative and does not infer access from GPS or UI filters.
- Nonadmin accounts array contains corporate display metadata for accounts linked to readable in-scope people, plus their own account. This supports schedule display. Permission maps are returned complete so frontend normalization does not manufacture protected differences; all account/permission changes remain forbidden. Backup grant does not bypass read/country filters. Field reports require both schedule and fieldMap read.
- Nonadmin PUT is compared to the projected current state, not the full hidden state. Changed accessible rows are merged into the authoritative state, preserving all hidden rows. Hidden-ID collisions are rejected.
- Nonadmin cannot delete any desktop/business record, including their own schedule/report. This deliberately overrides older mobile local-delete UI behavior.
- Writes require the corresponding screen grant. Slots, absences and fieldReports must belong to `me.personId`; assignment/ownership transfer and writing another employee are rejected.
- Nonadmin cannot alter accounts, people, permission maps, holidays or capacityOverrides. Accounts cannot escalate their own role. Client display logs are ignored, never trusted as audit.

## Photo contract

`PUT /api/media/{id}?personId={personId}&slotId={slotId}`

Raw bytes, `Content-Type: image/jpeg`, `image/png` or `image/webp`. Maximum 5 MiB. MIME and file signature must agree. Schedule must already exist with the same person, screen read/write must be granted, and nonadmin must be its person and photo owner. Existing photo cannot be rebound to another slot/person. Successful response:

```json
{"id":"nameplate-123","mimeType":"image/jpeg","size":12345}
```

Sequence: commit schedule/state, upload photo, then commit/update report metadata if needed. An uploaded photo is independent of state version, so refetch state after async work. If upload fails, do not claim the photo was saved. New ID on replacement is safer than overwriting. Initially SQL binary storage, no Blob dependency.

`GET /api/media/{id}`: raw image bytes, no-store, nosniff. Requires schedule read and schedule person's country scope. Anyone with permitted schedule read can view its photo, not only uploader. Missing/inaccessible schedule or media returns 404.

`DELETE /api/media/{id}`: 204, requires schedule write and ownership (or admin), returns 409 `MEDIA_STILL_REFERENCED` while any field report references it. Remove metadata first. Photos whose schedule has been admin-deleted are not exposed; manual administrator SQL maintenance is required for orphan cleanup in this initial implementation.

Metadata `fieldReports[].nameplate` uses existing `photoId,serial,ocrText,candidates,confidence,width,height,mimeType,capturedAt,userConfirmed`. Upload does not perform OCR. Client OCR/user confirmation is untrusted business data. Magic byte validation is not antivirus or a full image decoder; add scanning/re-encoding if policy requires it. No photo retention job is included.

## Health and errors

`GET /api/health` returns only `{"status":"ok"}`. It is liveness, not a SQL readiness check. Keep it under authenticated platform routes if desired. No connection strings, schema details or identities are returned.

Error body `{"error":"CODE"}`. 400 invalid schema/types/references, 401 missing/invalid AAD principal, 403 registration/permission/origin refusal, 404 inaccessible media, 409 version conflict or referenced photo, 413 oversized payload, 415 bad MIME, 503 generic storage/service unavailable. Errors never echo SQL exception text or secrets. Responses are no-store.

## Practical limits and verification

State JSON 5 MiB; each array at most 10,000 rows; IDs 128 characters; dates 1900–2200, real calendar dates; range at most 366 days; hours 1–24 integer for work, 0.01–24 for absences, 0–24 for overrides; weekly capacity 0–168; strict field allowlists, finite numeric values, unique IDs/emails/employee links, checked foreign references, safe http/https website URLs (no credentials/javascript/data). Photo 5 MiB, jpg/png/webp. SQL singleton serializes requests, including photo operations; suitable initial scale, not a high-volume design. Concurrent frontend clients must handle 409. Per-user rate limiting and complete schema migration tooling are not included.

From repository root:

```powershell
node --test tests/server-policy.js
```

The tests import only Node built-ins plus the dependency-free policy module, not mssql. In restricted sandbox where the test runner cannot launch subprocesses, run `node tests/server-policy.js` or require the test file in a single Node process. `api/policy-test-evidence.json` records the actually executed equivalent dependency-free harness, not an assertion that SQL/deployment was tested. Deployment acceptance must separately verify SWA anonymous denial, spoof-header rejection by platform, real registered account sign-in, state GET/PUT, concurrent stale PUT=409, SQL audit and binary photo roundtrip.

# Mobile App API (`/api/mobile/v1/*`) — Architecture & Engineering Rules

All mobile endpoints MUST follow these rules to keep the Flutter API clean, scalable, and 100% isolated from the existing website.

## 1. Strict Website Isolation
- **Never break or alter existing web endpoints (`/api/*`)** or web-only helpers.
- All mobile endpoints live under **`/api/mobile/v1/*`** and are implemented inside `server/mobile/`.
- Every new mobile file and exported mobile function must include a `// Mobile App API: ...` comment explaining its purpose.

## 2. Laravel-Style Layered Folder Structure
```text
server/mobile/
├── ARCHITECTURE_RULES.md
├── routes/          # URL matching & controller dispatch (e.g. mobileRouter.mjs)
├── middleware/      # Bearer auth, rate-limit hooks, request guards
├── validators/      # Input schema & payload validation (fail fast with 400/422)
├── controllers/     # Thin HTTP layer: parse -> validate -> call service -> sendJson
├── services/        # Business logic & DTO shaping (no raw req/res objects)
├── repositories/    # Data access wrappers (transact, snapshot reads)
└── enums/           # Mobile constants, status codes, error codes
```

## 3. Performance, Minimal Payloads & Anti-N+1 Rules
- **Minimal Key-Only Payloads:** Never send UI labels, headings, display text, or full `user` models on auth/action endpoints—return only required IDs, tokens, booleans, timestamps, and raw data keys.
- **No N+1 `readDatabase()` / `structuredClone` calls:** Read or transact once per request and pass the `database` snapshot into serializers and helpers.
- **No unbounded loops or scans:** Pre-index lookup maps (`Map` / `Set`) before iterating collections.
- **Use `writeDatabase.transact(...)` for all mutations:** Never use `readDatabase()` followed by `writeDatabase(database)` on shared state.
- **Paginate & slim payloads:** List endpoints must support pagination (`limit`, `offset`/`page`) and omit web-only fields.

## 4. Security & Auth Rules
- **Bearer token auth only:** Authenticate via `Authorization: Bearer <64-hex-token>` (never rely on browser cookies or `Origin` headers).
- **Explicit DTOs:** Never return raw `user` objects (strip `passwordHash`, `passwordSalt`, `passwordIterations`, internal tokens).
- **Brute-force & size limits:** Apply `limitRequest` / `limitAuthentication` and `readJson` body limits on all mobile routes.

## 5. Testing Requirement
- Every mobile controller/service must have unit tests in `server/mobile/*.test.mjs` covering success, validation (`400`/`422`), auth (`401`/`403`), and concurrency (`409`/idempotency).

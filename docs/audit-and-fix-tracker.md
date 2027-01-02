# Medulla (`medicomm`) — Full Audit & Fix Tracker

- **Branch:** `sudhir_cleanup` (`main` untouched at `2f0547fe`)
- **Last Updated:** 2026-12-20

---

## Completed Cleanup
- [x] Created isolated branch `sudhir_cleanup` from `main` without modifying `main` or client history.
- [x] Removed generated `dist/` (3,552 files, ~1.61 GB), `runtime-data/` (~11.2 MB), `devserver*.log`, and `*.tmp` probe files from `sudhir_cleanup` (`e4d550d4`).
- [x] Updated `.gitignore` to ignore `dist/`, `*.tmp`, and `storage/`.
- [x] Fixed `src/lib/api.js` (removed redundant `localStorage.removeItem` on every request, conditional `Content-Type`, preserved caller `AbortSignal`).
- [x] Configured local `git sparse-checkout` to exclude `public/theory-answers/` and `public/uploads/` (~23.8 GB freed locally; working tree reduced from 23.97 GB to ~150 MB).

---

## P0 — Critical Security & Financial Bugs
- [x] **Disable `TEST1` / `TEST2` coupons in production** (`server/payments.mjs:12-30`, `server/payments.test.mjs`) — Restricted `TEST1`/`TEST2` to non-production or `rzp_test_` keys via `allowTestCoupons`.
- [x] **Lock down `PATCH /api/profile/stats`** (`server.mjs:2814-2826`) — Rejects direct client stat overrides with `403`.
- [x] **Prevent `vite build` from exposing gated/internal files in `public/` → `dist/`** (`vite.config.js`) — Added `closeBundle()` cleanup in `privateTheoryAssets` to strip `short-notes.json`, `theory-answers`, `practice-question-bank.json`, `Medulla_TechStack_APIs_Documentation.pdf`, and `*.tmp` from `dist/`.
- [x] **Close auth & rate-limit bypasses on static/upload routes** (`server.mjs:4127-4198`) — Applied `stateStore.healthy` + `limitRequest` to `/short-notes.json` and `/theory-answers/*`, and extended `isPrivateUpload` to cover all `stateStore.isPrivateImage(...)` filenames.

---

## P1 — Multi-User Concurrency, Crashes & Scaling Bottlenecks
- [x] **Eliminate `409 Conflict` race conditions** — Converted handlers using `readDatabase()` + `writeDatabase()` to `writeDatabase.transact()`:
  - [x] `/api/create-order` (`server/payments.mjs:121-135`) — Uses `writeDatabase.transact` when available so concurrent writes don't drop `paymentOrders`.
  - [x] `handleDuelAction` (`server.mjs:3386`) — Now uses `writeDatabase.transact` for all matched duels (`rated`, `challenge`, `bot`, and `link`).
  - [x] `handleSignup` (`server.mjs:2678-2688`) — Re-checks username/email/mobile uniqueness inside `writeDatabase.transact`.
  - [x] `handleProfileUpdate` (`server.mjs:2800-2816`) — Updates `profileImagePath` inside `writeDatabase.transact`.
  - [x] `handleSubmitVivaAnswer` (`server.mjs:1542-1575`) & `handleSubmitClinicalCaseAnswer` (`server.mjs:2235-2266`) — Saves evaluated answers inside `writeDatabase.transact`.
  - [x] `handleJoinRatedDuelQueue` (`server.mjs:3434-3495`) & `handleAcceptDuelChallenge` (`server.mjs:3714-3758`) — Matches/queues players and charges tokens inside `writeDatabase.transact`.
  - [x] `handleDashboard` (`server.mjs:2846-2885`) & `handleFriends` (`server.mjs:3088-3165`) — Syncs analytics, study goals, practice attempts, and friend requests inside `writeDatabase.transact`.
  - [x] `handleSendDirectMessage` (`server.mjs:3259-3291`) & `handleSendCommunityMessage` (`server.mjs:4065-4091`) — Appends messages and queues push notifications inside `writeDatabase.transact`.
- [x] **Remove N+1 full-database `structuredClone` calls** (`server.mjs:2424-2467, 4190-4195`) — `sanitizePublicUserProfile` and `sanitizeSearchableUser` accept `database` and callers pass the active snapshot; `costly` AI rate-limit check reuses `testUser`.
- [x] **Fix SSE fan-out & `requestTimeout` conflict** (`server/practiceLive.mjs`, `server.mjs:4421`) — Added `maxClients = 5000` and `maxPerUser = 5` caps, disabled per-stream socket timeouts (`setTimeout(0)`), and removed full `readDatabase()` calls from the 25s keep-alive heartbeat.
- [x] **Fix global rate-limiter DoS** (`server/security.mjs:32`) — Increased default `maxKeys` from `10000` to `100000` while preserving live-limit non-eviction guarantees.
- [x] **Add process-level `unhandledRejection` / `uncaughtException` handlers** (`server.mjs:4406-4412`) — Logs structured JSON errors instead of crashing silently on unhandled rejections.

---

## P2 — Logic Breaks & Unhandled `500` Errors
- [x] **Fix global 1,000-session truncation** (`server.mjs:1427-1439, 1501, 2197`) — Replaced global `.slice(0, 1000)` with `trimUserSessions(...)` (per-user cap `25`, total safety ceiling `5000`) for `vivaSessions` and `clinicalCaseSessions`.
- [x] **Wrap `decodeURIComponent()` in `try/catch`** (`server.mjs:4127-4132`) — Malformed URLs like `/api/foo%ZZ` now throw `400 Invalid request path.` instead of `500`.
- [x] **Add error handling to Gemini question generation** (`server.mjs:3908-3980`) — Wrapped `requestGeminiQuestion` and `requestGeminiQuestionBatch` in `try/catch` returning `502` (or `HttpError.status`) instead of `500`.
- [x] **Handle missing local upload `ENOENT` gracefully** (`server.mjs:4335-4345`) — Returns `404 Not found.` instead of `500` when a local upload file is missing.
- [x] **Clean up orphaned uploads & bound growing arrays** (`server.mjs:2828-2838, 3308, 3934, 4022, 4147-4175`) — `handleProfileUpdate` removes `previousImagePath` after commit; `handleSendCommunityMessage` cleans up `imagePath` on transaction failure; capped `directConversations[].messages` (`500`), `communities[].messages` (`500`), and `database.questions` (`2000`).

---

## P3 — Database & Storage Flaws
- [ ] **Migrate off single-row JSONB `app_state` bottleneck** (`supabase/migrations/20261220000100_normalized_core_tables.sql`, `server/stateStore.mjs`) — Additive normalized tables, indexes, RLS, and `UNIQUE(app_key, email)` / `UNIQUE(app_key, username)` constraints are defined in `20261220000100_normalized_core_tables.sql`; runtime reader/writer cutover & data backfill require a live Supabase staging DB.
- [ ] **Eliminate per-write array-rewrite trigger** (`supabase/migrations/20261013000100_member_directory_and_subscriptions.sql:31-84`) — `medicomm_preserve_memberships` loops over all `paymentOrders` and `users` on every `app_state` update (drop after runtime cutover to normalized tables).
- [x] **Complete dual-DB parity & schema sync:**
  - [x] Added Supabase PostgREST backend to `server/massTestStore.mjs` (`medicomm_mass_test_question_sets`, `medicomm_mass_test_participants`) and wired it in `server.mjs:406-412`.
  - [x] Support local fallback for `/api/notepad/draft` (`server.mjs:1914`, `server/notepadStore.mjs:21-60`) — Added `localDir` file-backed revisioned draft storage for local dev instead of returning `503`.
  - [x] Sync `scripts/supabase-schema.sql` with `supabase/migrations/*` — Added `notepad_drafts`, `notepad_reviews`, `notepad_review_summaries`, and mass-test tables.
- [x] **Fix Firebase store edge cases** (`server/firebaseStore.mjs:111-155`, `server/firebaseNotepad.mjs:43-50`):
  - [x] `refreshLiveStats` updates `cached` safely when revision matches and guards missing `cached`.
  - [x] `putDraft` pre-checks existing revision before `blobs.put()` to avoid orphaned blobs on obvious `409`s.
  - [x] Added `gcBlobs()` in `server/firebaseStore.mjs` to delete unreferenced `blobs/{sha256}` chunks.
- [x] **Add unique temp filenames & cleanup in local JSON mode** (`server.mjs:350-363`) — Uses `${databasePath}.${process.pid}.${randomBytes(6).toString('hex')}.tmp` and unlinks temp file on failure.

---

## P4 — Frontend, Build & Code Structure Flaws
- [x] **Extract shared Gemini client from `server.mjs`** (`server/geminiClient.mjs`, `server.mjs`) — Extracted `resolveGeminiApiKey()` and `callGeminiJson()` and refactored `requestGeminiQuestion` / `requestGeminiQuestionBatch` to use them. *(Further splitting of `server.mjs` routes can be done alongside `/api/mobile/v1/*`.)*
- [x] **Code-split `src/App.jsx` heavy views** (`src/App.jsx`, `vite.config.js`) — Converted 16 heavy views (`ShortNotes`, `AnswerNotepad`, `CommunityHub`, `CommunityThreads`, `CompeteArena`, `FriendDuelSetup`, `Leaderboard`, `DirectChat`, `UniversityPrep`, `CustomModules`, `UsmleModules`, `FmgeYears`, `TextbookSources`, `DashboardActivity`, `RazorpayCheckout`, `WebsiteReviews`) to `React.lazy` + `<Suspense>` alongside vendor `manualChunks`.
- [x] **Fix heavy `localStorage` & wasteful polling:**
  - [x] Guarded `writeCachedPracticeLibrary` (`src/App.jsx:272-282`) to skip synchronous `localStorage` serialization when total questions > 500.
  - [x] Removed dead `SESSION_TOKEN_KEY` (`src/lib/clientStorage.js` and `src/App.jsx`).
  - [x] Paused `/api/duels/rated/queue` polling when `document.hidden` and removed unused `duelQuestions` dep (`src/App.jsx:1630-1637`).
  - [x] Reduced `useAccountOverview` fallback polling to 60s when `EventSource` is active and paused when `document.hidden` (`src/lib/useAccountOverview.js:47-63`); paused `PromotionBanner` 1s clock when `document.hidden` (`src/components/PromotionBanner.jsx:18-26`).
- [x] **Clean up `package.json`, `tsconfig.json` & build pipeline:**
  - [x] Moved `typescript`, `tailwindcss`, `postcss`, `autoprefixer` to `devDependencies` and added `typecheck` script (`package.json`).
  - [x] Removed unused packages (`@hookform/resolvers`, `react-hook-form`, `@radix-ui/react-progress`, `@radix-ui/react-switch`, `class-variance-authority`), keeping `zod` for API validation.
  - [x] Updated `scripts/sync_ai_questions_to_practice_bank.mjs` to compare serialized output before writing, avoiding unnecessary 45.4 MB rewrites on `prebuild`.
- [x] **Add SEO & PWA metadata** (`index.html`, `public/manifest.webmanifest`) — Added meta description, canonical URL, Open Graph/Twitter tags, manifest `description`, and `maskable` icon.

---

## Mobile API (`/api/mobile/v1/*`) — In Progress
- [x] Created [server/mobile/ARCHITECTURE_RULES.md](file:///D:/projects/medicomm/server/mobile/ARCHITECTURE_RULES.md) enforcing strict website isolation, Laravel-style layering, anti-N+1, `writeDatabase.transact`, and Bearer token auth.
- [x] Implemented Mobile Auth (`/api/mobile/v1/health`, `/auth/login`, `/auth/signup`, `/auth/session`, `/auth/logout`, `/auth/account`) in `server/mobile/` with `// Mobile App API` comments and unit tests (`server/mobile/mobileAuth.test.mjs`).

---

## P5 — Deep-Dive: Flow Breaks, Error Displays & Performance Bottlenecks

### 1. Broken Error Displays & Error Shapes
- [x] **`leaveDuelQueue` wipes its own error message** (`src/App.jsx:2817-2827`) — Now calls `resetDuel(false)` before `setDuelMessage(...)` on error so the error stays visible.
- [x] **Silent `catch {}` in notification accept/decline** (`src/App.jsx:2925-2962`) — `handleAcceptNotification` and `handleDeclineNotification` now surface API errors via `setDuelMessage(...)`.
- [x] **Silent local delete on failed server delete** (`src/components/ShortNotes.jsx:381-392`) — `handleDeleteCustomNote` aborts local deletion and shows `setCreateError(...)` if `DELETE /api/short-notes/custom` fails.
- [x] **Inconsistent error JSON shape** (`server.mjs:2626-2632`) — `handlePublicUserProfile` now includes `{ message: ..., error: ... }`.

### 2. User Flow Breaks & Race Conditions
- [x] **`handleCreateVivaSession` fails with `409` if any user writes during Gemini call** (`server.mjs:1495`) — Saves session inside `writeDatabase.transact(...)`.
- [x] **`handleAcceptDuelChallenge` doesn't check `cancelled` inside `transact`** (`server.mjs:3755`) — Added `latestRoom.status === "cancelled"` check inside `writeDatabase.transact`.
- [x] **Remaining non-transactional `writeDatabase` handlers** (`server.mjs`) — Converted `handleQuestionBookmarkUpdate`, `handleOpenDirectConversation`, `handleDuelQuestions` (bot duel), `handleLeaveRatedDuelQueue`, `handleCreateDuelChallenge`, `handleDeclineDuelChallenge`, `handleCancelDuelChallenge`, `handleCreateCommunity`, `handleJoinCommunity`, `handleRemoveCommunityMember`, and `handleCreateClinicalCaseSession` to `writeDatabase.transact(...)`.
- [x] **Frontend rapid-click & state-updater side-effect bugs:**
  - [x] Added `duelStartBusyRef` busy guard to `startDuel` & `startBotDuel` (`src/App.jsx:2740-2825`).
  - [x] Moved `POST /api/short-notes/custom` out of `setCustomQuestions` updater (`src/components/ShortNotes.jsx:165-190`).
  - [x] Moved `writeAnalyticsEvents` / `writePracticeProgress` out of state updaters (`src/App.jsx:1735-1820`).

### 3. Performance & Optimization Bottlenecks
- [x] **Uncached `readUsmleModules()`** (`server/usmleModules.mjs:1-16`) — Cached by file `mtimeMs`.
- [x] **Uncached `buildPracticeLibrary()`** (`server.mjs:588-688`) — Cached by library/stored-questions key so repeated reads and `POST /api/practice/attempts` don't rebuild the 45.4 MB bank.
- [x] **Synchronous `gzipSync` on main thread** (`server.mjs:2314-2338`) — Offloads compression of payloads > 32 KB to async `zlib.gzip`.
- [x] **`O(Users × Orders)` loop in `reconcileSubscriptions`** (`server/subscriptions.mjs:55-74`) — Pre-indexes `paymentOrders` by `userId` (`O(U + O)`).
- [x] **Unmemoized frontend filtering & DOM bloat:**
  - [x] Memoized `basePracticeQuestions` & `currentPracticeQuestions` with `useMemo` + `Map` lookup (`src/App.jsx:921-945`).
  - [x] Windowed `.practice-question-status-strip` to 50 buttons around `practiceQuestionIndex` (`src/App.jsx:4750-4785`).
  - [x] Memoized `subjectCustomQuestions`, `allQuestions`, `samples`, `totalReviewed`, `visibleQuestions`, `visibleTopics` (`src/components/ShortNotes.jsx`).

### 4. Frontend Code Architecture & Duplication
- [ ] **Heavy prop drilling in `App.jsx`** — 28 props to `CommunityThreads` (`5279-5311`), 17 props to `CommunityHub` (`5314-5343`).
- [x] **Duplicated helpers** — Extracted `getInitials` and `countWords` into `src/lib/textUtils.js` and reused in `src/App.jsx`.

---

## P6 — Component & Server Module Deep Sweep

### 1. Server Modules (`server/*.mjs`)
- [x] **TOCTOU race & unbounded prompt in `server/shortNotes.mjs`** (`136-195`) — Added `pending.add(user.id)` before `await reviewStore.reviews(...)` with `try/catch` cleanup, and enforced 3–1,000 char `customQuestion.prompt` validation.
- [x] **`syncAnalyticsEvents` `RangeError` & batch cap in `server/dashboard.mjs`** (`152-190`) — Validates `Date.parse(event.answeredAt)` before `.toISOString()` and caps `clientEvents` to `200` per request.
- [x] **Push handler stale read & null-body `TypeError` in `server/push.mjs`** (`82-125`) — Validates non-null object payload and uses `change(...)` 409-retry loop instead of stale `read()` + `write()`.
- [x] **Orphaned Firebase Auth user, email case bug & unthrottled `resend` in `server/firebaseEmailAuth.mjs`** (`106-225`) — Pre-validates before `auth.createUser`, cleans up newly created Auth user on error, normalizes email for `passwordSignIn`, and rate-limits `resend(idToken)` (60s cooldown, 5/hour).

### 2. React Components (`src/components/*.jsx`)
- [x] **Rules of Hooks crash in `src/components/TheoryAnswerDocument.jsx`** (`5-19`) — Moved early `if (!pageCount) return null;` after all hooks (`useState`, `useRef`, `useCallback`).
- [x] **Stale annotations on question change in `src/components/TheoryAnswerNotepad.jsx`** (`141-147`) — Added `useEffect` to reload annotations and clear redo stack when `storageKey` or `pageCount` changes.
- [x] **Unhandled rejection in `ChallengeNotificationLanding`** (`src/components/NotificationSettings.jsx:28-35`) — Added `catch` block in `respond()` to display errors.
- [x] **Create modal stays open in `src/components/CommunityHub.jsx`** (`406-416`) — Calls `setCreateOpen(false)` after `await p.onCreate(event)` succeeds.
- [x] **Clipboard/invite/remove bugs in `src/components/CommunityThreads.jsx`** (`97-130, 985-1000`) — Only sets `copiedLink` after `await p.onInvite` resolves, cleans up `setTimeout` timers on unmount, and disables "Remove" member button while in flight.
- [x] **Unmemoized calculations on 1s tick in `src/components/FmgePracticeTests.jsx`** (`132-145`) — Memoized `tests`, `answered`, and `marked` with `useMemo` above early returns.
- [x] **Silent config error in `src/components/GoogleSignIn.jsx`** (`22-25`) — Displays error feedback instead of silent `.catch(() => {})`.

### 3. Final Recheck Fixes
- [x] **Fixed `latestUsers` `ReferenceError` in `server.mjs:3410` (`handleDuelQuestions`)** — Declared `let latestUsers;` before the `writeDatabase.transact` block.
- [x] **Added `writeDatabase.transact` to `server/reviews.mjs:64-95`** — Serializes `PUT`/`DELETE /api/reviews` mutations through `transact` (with fallback for mock fixtures).
- [x] **Added `<Suspense>` boundary for guest duel invite flow (`src/App.jsx:5670-5675`)** — Wraps lazy `CompeteArena` (`renderCompete(true)`) inside `<Suspense>` on `#duel-invite=` routes.
- [x] **Fixed stale `analyticsEvents` closure in `syncMatch` (`src/App.jsx:698-701, 1737-1748`)** — Restored functional `setAnalyticsEvents(current => ...)` and moved `writeAnalyticsEvents(user, analyticsEvents)` into a `useEffect`.
- [ ] **Minor UI polish (optional):** Surface notification accept/decline errors globally outside `CompeteArena` (`src/App.jsx:2945-2979`), and wire a `Ctrl/Cmd+K` trigger for `commandOpen` in `src/components/AppShellV2.jsx:160`.


---

## Mobile App API (`/api/mobile/v1/*`)
- [x] Architecture & rules guide (`server/mobile/ARCHITECTURE_RULES.md`)
- [x] Auth endpoints (`/api/mobile/v1/health`, `/auth/login`, `/auth/signup`, `/auth/session`, `/auth/logout`, `/auth/account`)
- [x] Home screen endpoints (`/api/mobile/v1/home`, `/home/university-subjects`, `/home/grand-test/register`)
- [x] Swagger / OpenAPI docs (`/api/mobile/v1/openapi.json`, `/api/mobile/v1/docs`)
- [x] Practice endpoints (`/api/mobile/v1/practice/overview`, `/practice/subjects`, `/practice/questions`, `/practice/attempt`, `/practice/bookmarks`) + OpenAPI docs
- [x] Topic-Wise & Custom Modules endpoints (`/topic-wise/*`, `/custom-modules/*`)
- [x] Theory Practice endpoints (`/theory/subjects`, `/theory/clinical-cases/*`, `/theory/short-notes/*`, `/theory/notepad/save`)
- [x] Mock & Grand Tests endpoints (`/tests`, `/tests/blueprint`, `/tests/attempts`, `/tests/:id/start|save-exit|submit-part|result`)
- [x] Compete, Analytics & Leaderboard endpoints (`/compete/*`, `/analytics/overview`, `/leaderboard*`)
- [x] Community, Friends, Chat, Profile, Notifications & Subscriptions endpoints (`/communities*`, `/friends*`, `/users/search`, `/chats/*`, `/user/*`, `/notifications*`, `/subscriptions/*`)
- [x] Full OpenAPI 3.0.3 response schemas across all `/api/mobile/v1/*` paths (`/api/mobile/v1/openapi.json` & `/api/mobile/v1/docs`)
- [x] Gap & Real-time endpoints: Auth metadata/forgot/reset/OAuth, FCM device token, Practice subject-years/detail/flag, Theory custom-notes list/star/detail/PDF, Test leaderboard, Live Duel room join/answer/forfeit, Community leave, Clear Chat, Razorpay verify/coupon/token-topup, SSE (`/chats/live`, `/compete/live`), and WebSocket (`/api/mobile/v1/ws`)

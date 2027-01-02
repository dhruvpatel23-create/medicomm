# Medulla production release

The production checkout is `/var/www/medullaprep.com` and PM2 runs `medullaprep`. Merge changes into GitHub `main` and deploy the verified commit from `origin/main`. In particular, merge mobile updates through `main` before deploying them.

1. Fetch `main` and record the running commit with `git rev-parse HEAD`. Prepare the build in a separate checkout. Leave the running build and runtime storage in place while preparing the candidate.
2. Run `node scripts/check-note-release.mjs <running-commit> <candidate-commit>` from the candidate checkout. Require the candidate to descend from the running release with `git merge-base --is-ancestor <running-commit> <candidate-commit>`. If the check reports missing files or answers, merge the published changes into the candidate and run it again.
3. Deploy only after the candidate build and smoke tests pass. Verify these response codes on the live domain after the switch.

| Endpoint | Expected status |
| --- | --- |
| `/health/ready` | 200 |
| `/api/auth/session` signed out | 401 |
| `/api/theory-notes?subjectId=anatomy` | 200 |
| `/api/mobile/v1/openapi.json` | 200 |

Verify a revised Short Notes answer with an authorized session. Keep its catalog entry and all referenced files in the same release. The catalog and answer media are served from `public/`. Generated copies under `dist/` are disposable.

The **published-notes** GitHub check compares a pull request or push to the previous version of `main`. For planned removal of previously published content, review the reported changes and update the guard as part of the same release.

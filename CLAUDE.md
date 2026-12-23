@AGENTS.md

# Tyler's Corner

A personal Android app for one user: today view, training log, study log and kanban.
Tyler owns product and architecture decisions and reviews every change. Claude writes most of the code.

## Workflow
- Never push to `main`. A merge to `main` ships to Tyler's phone.
- One GitHub issue, one branch, one pull request. For anything non-trivial, agree on a plan before coding.
- Each pull request says what changed, why it was built that way, and how to try it, in terms Tyler can learn from.
- Leave one small, fun, optional piece per feature for Tyler to write, and mark it in the pull request.
- Run `npm run typecheck` and `npm run bundle` before opening a pull request.

## Releases
- JavaScript-only changes ship over the air through `.github/workflows/deploy.yml`.
- Anything that changes native code (a new native module, config plugin, permission, icon or Expo SDK) must bump `version` in `app.json` and needs a new build: `npx eas-cli@latest build -p android --profile phone`. Say so at the top of the pull request.
- Skipping the version bump can send an update to a build that can't run it, and crash the app.
- Builds are limited on Expo's free plan. Batch native changes.

## Data
- SQLite on the phone is the source of truth. No backend yet. Export must exist before Tyler relies on the logs.
- Never delete or rewrite existing user data in a migration without a tested path.
- Read calendar events live. Never copy work calendar events into storage, logs or a backend.
- No secrets, personal logs or WVU data in this repo.

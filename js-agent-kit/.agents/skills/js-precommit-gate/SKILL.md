---
name: js-precommit-gate
description: Use before declaring a task finished, preparing a summary, or running git commit. Runs formatting, ESLint, JSDoc type checking, full tests, and a diff sanity check.
---

# JS / Node.js Pre-Commit Verification Gate

Never say "done" or run `git commit` until every configured check below passes with **zero errors and zero warnings**.

## 1. Run the Full Verification Sequence

Run these commands in order from the project root (substitute `pnpm` or `yarn` if the repo uses a lockfile for them):

```bash
# 1. Check formatting (if this fails, run `npm run format` and re-check)
npm run format:check

# 2. Run ESLint with zero warnings allowed
npm run lint

# 3. Run static JSDoc / type check (uses jsconfig.json or tsconfig.json)
npm run typecheck

# 4. Run the full unit and integration test suite
npm test
```

*(Note: If the repo intentionally omits one of these optional scripts—e.g. a zero-dependency Node script using only `node --test`—run the applicable checks and explicitly state which ones ran.)*

## 2. Diff Hygiene Check

Before committing or handing back control, inspect your changes with `git status` and `git diff --stat`:

- [ ] No leftover `debugger;`, temporary `console.log()`, or commented-out debug code.
- [ ] No newly introduced `eslint-disable`, `@ts-ignore`, or `test.only` / `test.skip`.
- [ ] Every modified file belongs to the current task—no accidental edits or stray lockfile changes.
- [ ] No unapproved changes to exported APIs, `package.json` dependencies, or module layouts.
- [ ] All newly added or changed `export` items have complete JSDoc (`/** ... */`) comments.

## 3. Report Results Clearly

When finishing, give a concise summary of:
1. What changed (grouped by module).
2. Confirmation that formatting, lint, typecheck, and tests all passed.
3. Any optional follow-up ideas or tech debt spotted along the way.

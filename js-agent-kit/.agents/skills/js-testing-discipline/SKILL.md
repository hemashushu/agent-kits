---
name: js-testing-discipline
description: Use when writing unit tests, adding edge-case coverage, fixing bugs, or debugging failing tests in a JavaScript or Node.js project.
---

# JS / Node.js Testing Discipline

Tests are our safety net against silent regressions—especially in a dynamically typed language. Keep them close to the code, thorough, and honest.

## 1. Where Tests Live

- **Unit tests live beside each module (colocated)**: For `src/parser.js`, put its unit tests right next to it in `src/parser.test.js` (or `src/parser/index.test.js`). Keeping tests paired with the module makes them easy to find and hard to forget during refactors.
- **Integration tests live in `tests/`**: Put tests that exercise multiple modules together, CLI invocations, or HTTP/file workflows under the repository's `tests/` directory.
- **Default test runner**: Use Node.js's built-in `node:test` and `node:assert/strict` unless the project already configures another runner (such as Vitest or Jest)—in which case follow the existing runner.

## 2. What Every New Feature Must Test

When implementing a feature or module, write unit tests covering at least:

1. **Happy path**: Normal expected inputs and outputs.
2. **JS-specific edge cases**: `null`, `undefined`, empty strings/arrays/objects, `0`, negative numbers, `NaN`, malformed JSON, and async rejections/timeouts.
3. **Error paths**: Confirm invalid inputs throw or reject with the exact expected error type/message (using `assert.throws` / `assert.rejects`) instead of silently returning `undefined` or `NaN`.

### Bug-Fix Rule (Regression Lock)

When fixing a bug:
1. First write a test that reproduces the bug and watch it fail.
2. Fix the implementation.
3. Confirm the new test—and the entire suite—now passes.

## 3. Never Cheat a Failing Test (Hard Rule)

When an existing test fails, **do not** make it green by sabotaging the test. Specifically, never:

- Delete, comment out, or mark an existing test `.skip` / `{ skip: true }` or leave `.only` behind.
- Loosen assertions or change expected values to match buggy output.
- Mock away the core logic under test just to force a pass.
- Hardcode special-case branches in production code solely to satisfy a test input.

If you believe an old test is genuinely outdated due to an intentional requirement change, **stop and explain the conflict to the user** before editing the test.

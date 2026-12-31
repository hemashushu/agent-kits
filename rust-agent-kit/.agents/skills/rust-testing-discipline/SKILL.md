---
name: rust-testing-discipline
description: Use when writing unit tests, adding edge-case coverage, fixing bugs, or debugging failing tests in a Rust project.
---

# Rust Testing Discipline

Tests are our safety net against silent regressions. Keep them close to the code, thorough, and honest.

## 1. Where Tests Live

- **Unit tests live inside each submodule**: Put unit tests at the bottom of the same file inside a `#[cfg(test)] mod tests { use super::*; ... }` block. This keeps tests paired with the code they verify and lets them test private helpers directly.
- **Integration tests live in `tests/`**: Put tests that exercise multiple modules together—or verify only the external `pub` API—under the repository's `tests/` directory.

## 2. What Every New Feature Must Test

When implementing a feature or submodule, write unit tests covering at least:

1. **Happy path**: Normal expected inputs and outputs.
2. **Edge cases**: Empty inputs, zero values, max/min bounds, off-by-one boundaries, and malformed data.
3. **Error paths**: Confirm invalid inputs return the exact expected `Err(...)` variant instead of silently succeeding or panicking.

### Bug-Fix Rule (Regression Lock)

When fixing a bug:
1. First write a test that reproduces the bug and watch it fail.
2. Fix the implementation.
3. Confirm the new test—and the entire suite—now passes.

## 3. Never Cheat a Failing Test (Hard Rule)

When an existing test fails, **do not** make it green by sabotaging the test. Specifically, never:

- Delete, comment out, or mark an existing test `#[ignore]`.
- Loosen assertions or change expected values to match buggy output.
- Hardcode special-case branches in production code solely to satisfy a test input.

If you believe an old test is genuinely outdated due to an intentional requirement change, **stop and explain the conflict to the user** before editing the test.

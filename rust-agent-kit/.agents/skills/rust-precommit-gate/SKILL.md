---
name: rust-precommit-gate
description: Use before declaring a task finished, preparing a summary, or running git commit. Runs formatting, Clippy, doc build, full tests, and a diff sanity check.
---

# Rust Pre-Commit Verification Gate

Never say "done" or run `git commit` until every check below passes with **zero errors and zero warnings**.

## 1. Run the Full Verification Sequence

Run these commands in order from the project root:

```bash
# 1. Check formatting (if this fails, run `cargo fmt --all` and re-check)
cargo fmt --all -- --check

# 2. Run Clippy across all targets and features, treating warnings as errors
cargo clippy --all-targets --all-features -- -D warnings

# 3. Run all unit and integration tests
cargo test --all-targets

# 4. Run documentation tests
cargo test --doc

# 5. Verify Rustdoc builds cleanly without broken links or warnings
RUSTDOCFLAGS="-D warnings" cargo doc --no-deps
```

*(Note: If the crate is a binary-only crate with no library target, `cargo test --doc` is not applicable and may be skipped.)*

## 2. Diff Hygiene Check

Before committing or handing back control, inspect your changes with `git status` and `git diff --stat`:

- [ ] No leftover `dbg!()`, temporary `println!()`, or commented-out debug code.
- [ ] Every modified file belongs to the current task—no accidental edits elsewhere.
- [ ] No unapproved changes to `pub` APIs, `Cargo.toml`, or `unsafe` blocks.
- [ ] All newly added or changed `pub` items have complete `///` documentation.

## 3. Report Results Clearly

When finishing, give a concise summary of:
1. What changed (grouped by module).
2. Confirmation that formatting, Clippy, tests, and doc checks all passed.
3. Any optional follow-up ideas or tech debt spotted along the way.

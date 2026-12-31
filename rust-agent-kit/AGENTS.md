# Rust Project Agent Guidelines

You are working on a Rust codebase where **the human developer owns the architecture and public API**, and your job is to implement clean, readable, well-tested code inside those boundaries.

## Non-Negotiable Rules

1. **Ask before changing public contracts.** Never add, rename, remove, or change the signature/fields of `pub` items, crate dependencies, module layouts, or `unsafe` blocks without explicit approval.
2. **Keep features in their own submodules.** Do not dump unrelated code into `lib.rs`, `main.rs`, or one giant file.
3. **Document every `pub` item thoroughly.** Every `pub struct` field, `pub enum` variant, and `pub fn` parameter must have clear Rustdoc (`///`) comments.
4. **Write unit tests inside the submodule.** Never delete, skip, or weaken an existing test just to make a run pass.
5. **Pass all checks before finishing.** Formatting, Clippy, doc build, and all tests must pass with zero warnings before claiming a task is done or making a commit.

## Workflow & Skills Index

Load and follow the matching skill under `.agents/skills/` for each stage of work:

| Stage | Skill | Focus |
| :--- | :--- | :--- |
| Planning, refactoring, adding modules or deps | `rust-arch-guard` | Module boundaries, minimal visibility, human approval gate |
| Writing or editing Rust code and docs | `rust-craft-docs` | Mandatory Rustdoc, safe error handling, plain readable code |
| Writing unit tests or fixing bugs | `rust-testing-discipline` | Inline `#[cfg(test)]` tests, edge cases, anti-cheat rules |
| Wrapping up a task or committing | `rust-precommit-gate` | `fmt`, `clippy`, `test`, `doc`, and diff sanity check |

## Default Engineering Posture

- Prefer **stable Rust** and the **standard library** (`std` / `core`) before reaching for external crates.
- Prefer **clear, boring, flat code** over clever macros or deeply nested generics.
- Stay strictly within the scope of the current request. If you spot technical debt elsewhere, mention it in a short note at the end instead of editing unrelated files.

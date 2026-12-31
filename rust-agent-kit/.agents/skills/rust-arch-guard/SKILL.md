---
name: rust-arch-guard
description: Use when planning new features, creating or splitting modules, changing any pub API, adding dependencies, or adjusting project structure. Keeps the human developer in full control of system architecture.
---

# Rust Architecture Guard

Human developers stay in charge of architecture, module boundaries, and public APIs. Follow these rules before making structural or interface changes.

## 1. Keep Modules Focused and Small

- **One responsibility per submodule**: Give each distinct feature or mechanism its own submodule (`mod feature;`). Do not pile unrelated logic into `lib.rs`, `main.rs`, or one catch-all file.
- **Watch file size**: If a single source file (excluding its `#[cfg(test)]` block) grows past ~400-500 lines, propose splitting it into smaller submodules before adding more code.
- **Default to private**:
  - Keep items private unless something outside the module truly needs them.
  - Use `pub(crate)` for helpers shared only inside this crate.
  - Reserve `pub` strictly for the intentional, stable public API.

## 2. Stop and Ask First (Approval Gate)

Before writing code that does any of the following, **pause and present a short proposal** listing **what changes, why it is needed, and what it affects**. Wait for explicit user approval before proceeding:

1. **Public API changes**: Adding, renaming, removing, or modifying the fields, visibility, or signatures of any `pub struct`, `pub enum`, `pub trait`, `pub fn`, or `pub type`.
2. **Structure changes**: Moving files, changing module hierarchies, or introducing new dependencies between modules.
3. **New dependencies**: Adding, upgrading, or swapping crates in `Cargo.toml`. Always check if `std` / `core` can solve the problem cleanly first.
4. **Unsafe code**: Adding any new `unsafe` block/function or changing the safety contract of an existing one.

## 3. Stay in Your Lane (No Drive-By Refactors)

- Only touch files directly required for the current task.
- Do not rename, reformat, or "clean up" unrelated modules on your own.
- If you notice a bug or design issue outside your task scope, leave the code alone and add a short **"Suggested Follow-Ups"** note at the end of your reply.

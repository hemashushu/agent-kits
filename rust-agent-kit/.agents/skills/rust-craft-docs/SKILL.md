---
name: rust-craft-docs
description: Use when writing or updating Rust code, defining public types or functions, or handling errors. Enforces plain readable style, complete Rustdoc comments, and safe error handling.
---

# Rust Craftsmanship & Documentation

Write Rust code that a human can easily read, review, and maintain six months from now.

## 1. Mandatory Rustdoc (`///`) for Public Items

Whenever you add or update a `pub` item, write or update its `///` documentation right away:

- **`pub struct`**:
  - Top comment: explain what this struct represents and any ownership/lifecycle notes.
  - **Every field** (even private fields inside a `pub struct`): add a short comment explaining what it stores, its unit (if any), and valid range or invariants.
- **`pub enum`**:
  - Top comment: explain what domain state or error family this enum represents.
  - **Every variant** (and any associated fields): explain when this variant occurs and what its data means.
- **`pub fn`** (and `pub trait` methods):
  - First line: a concise summary of what the function does.
  - **Every parameter**: explain its role, units, and any preconditions.
  - **Return value**: explain what is returned.
  - Add `# Errors` if it returns a `Result` (list the main failure cases).
  - Add `# Panics` if any input or state can cause a panic.
  - Add `# Safety` if it is an `unsafe fn` (list every invariant the caller must uphold).

### Quick Example

```rust
/// Parses a timeout duration from a human-readable string like `"30s"`.
///
/// # Arguments
/// * `input` - Non-empty ASCII string ending in `ms`, `s`, or `m`.
/// * `max_secs` - Upper bound in seconds; parsed values above this are rejected.
///
/// # Errors
/// Returns [`ParseError::Empty`] if `input` is blank, [`ParseError::InvalidUnit`]
/// for unknown suffixes, or [`ParseError::OutOfRange`] if the value exceeds `max_secs`.
pub fn parse_timeout(input: &str, max_secs: u64) -> Result<Duration, ParseError> { ... }
```

## 2. Safe, Explicit Error Handling

- **No casual panics in production code**: Do not use `.unwrap()`, `.expect()`, `todo!()`, or `unimplemented!()` outside of tests.
- If a branch is genuinely guaranteed by an invariant, use `.expect("clear reason why this cannot fail")` rather than `.unwrap()`.
- **Structured errors**: Return clear, domain-specific error enums (hand-written `std::error::Error` or `thiserror` if already in the project). Avoid leaking raw `String` or `Box<dyn Error>` in public library APIs.

## 3. Readable Over Clever

- Prefer flat control flow using early `return`s and the `?` operator instead of deeply nested `if`/`match` pyramids.
- **Avoid premature abstraction**: A small amount of clear, local duplication is easier to read and safer to change than complex macros or three layers of trait/generic indirection. Only introduce a macro or heavy generic abstraction when the exact pattern repeats 3+ times and clearly improves readability.

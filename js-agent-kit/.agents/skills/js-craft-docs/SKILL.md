---
name: js-craft-docs
description: Use when writing or updating JavaScript / Node.js code, defining exported functions, classes, or object shapes, or handling async errors. Enforces complete JSDoc, safe error handling, and plain readable JS.
---

# JS / Node.js Craftsmanship & Documentation

Write JavaScript that a human can easily read, review, and type-check via JSDoc six months from now.

## 1. Mandatory JSDoc (`/** ... */`) for Exported Items

Whenever you add or update an exported symbol, write or update its JSDoc comment right away so both humans and `tsc --noEmit` (`checkJs`) can verify it:

- **Exported object shapes (`@typedef`)**:
  - Top comment: explain what this structure represents.
  - **Every `@property`**: specify type, meaning, unit (if any), and valid range or optionality.
- **Exported classes**:
  - Top comment: explain the class's responsibility and lifecycle (e.g., whether `close()` must be called).
  - **Every field / constructor parameter / public method**: document its role and invariants.
- **Exported functions**:
  - First line: a concise summary of what the function does.
  - **Every `@param`**: include accurate JSDoc type, role, units, and preconditions.
  - **`@returns`**: include type and semantics (use `Promise<T>` for `async` functions).
  - **`@throws`**: list expected error types and the conditions that trigger them.

### Quick Example

```js
/**
 * @typedef {object} RetryPolicy
 * @property {number} maxAttempts - Total attempts before failing (must be >= 1).
 * @property {number} baseDelayMs - Initial backoff delay in milliseconds (>= 0).
 */

/**
 * Parses a timeout string such as `"30s"` into milliseconds.
 *
 * @param {string} input - Non-empty ASCII string ending in `ms`, `s`, or `m`.
 * @param {number} maxMs - Upper bound in milliseconds; larger values are rejected.
 * @returns {number} Parsed duration in milliseconds.
 * @throws {RangeError} If the input is empty, has an unknown unit, or exceeds `maxMs`.
 */
export function parseTimeoutMs(input, maxMs) { ... }
```

## 2. Safe Error & Async Handling

- **Never swallow errors**: Empty `catch {}` blocks are forbidden. Either handle the error explicitly, add context and rethrow (`throw new Error("Failed to load config", { cause: err })`), or log and propagate intentionally.
- **Always throw `Error` instances**: Never `throw "some string"` or plain objects.
- **No floating promises**: Every `async` call must be `await`ed, returned, or explicitly handled with `.catch(...)`.
- **Validate boundaries**: Check untrusted inputs (CLI args, JSON payloads, environment variables, file contents) at module boundaries before passing them deeper.

## 3. Clean, Footgun-Free JS

- Use `const` by default and `let` only when reassignment is necessary. Never use `var`.
- Always use strict equality (`===` and `!==`) and explicit semicolons (do not rely on Automatic Semicolon Insertion).
- Prefer explicit `node:` specifiers for built-in modules (`import fs from 'node:fs/promises';`).
- **Readable over clever**: Prefer flat control flow with early returns over nested `if`/`try` pyramids. Avoid `Proxy` magic, monkey-patching built-in prototypes, or over-engineered abstract factories unless a clear repeating need (3+ sites) justifies them.

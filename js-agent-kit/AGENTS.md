# JS / Node.js Project Agent Guidelines

You are working on a JavaScript / Node.js codebase where **the human developer owns the architecture and public API**, and your job is to implement clean, readable, well-tested code inside those boundaries.

## Non-Negotiable Rules

1. **Ask before changing public contracts.** Never add, rename, remove, or change exported functions, classes, types, CLI flags, HTTP/IPC schemas, npm dependencies, or module layouts without explicit approval.
2. **Keep features in their own modules.** Do not dump unrelated code into `index.js`, `main.js`, or one giant utility file.
3. **Document every exported item with JSDoc.** Every exported function parameter, return value, thrown error, class field, and object shape (`@typedef`) must have clear JSDoc (`/** ... */`) comments.
4. **Keep unit tests colocated and honest.** Put unit tests next to each module (`foo.test.js` beside `foo.js`). Never delete, skip, or weaken an existing test just to make a run pass.
5. **Pass all checks before finishing.** Formatting, ESLint, JSDoc type checking (`tsc --noEmit`), and all tests must pass with zero warnings before claiming a task is done or making a commit.

## Workflow & Skills Index

Load and follow the matching skill under `.agents/skills/` for each stage of work:

| Stage | Skill | Focus |
| :--- | :--- | :--- |
| Planning, refactoring, adding modules or packages | `js-arch-guard` | Module boundaries, minimal exports, human approval gate |
| Writing or editing JS code and JSDoc | `js-craft-docs` | Mandatory JSDoc, safe async/error handling, readable JS |
| Writing unit tests or fixing bugs | `js-testing-discipline` | Colocated `*.test.js` tests, edge cases, anti-cheat rules |
| Wrapping up a task or committing | `js-precommit-gate` | Format, lint, typecheck, test suite, and diff sanity check |

## Default Engineering Posture

- Prefer **standard ES Modules (`import`/`export`)** and **Node.js built-ins** (`node:fs`, `node:path`, `node:crypto`, `node:http`, `node:test`, global `fetch`) before adding third-party npm packages.
- Prefer **explicit, boring, flat code** over clever metaprogramming, prototype hacks, or deeply nested abstractions.
- Stay strictly within the scope of the current request. If you spot technical debt elsewhere, mention it in a short note at the end instead of editing unrelated files.

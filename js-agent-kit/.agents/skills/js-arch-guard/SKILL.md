---
name: js-arch-guard
description: Use when planning new features, creating or splitting JS modules, changing any exported API, adding npm packages, or adjusting directory structure. Keeps the human developer in full control of system architecture.
---

# JS / Node.js Architecture Guard

Human developers stay in charge of architecture, module boundaries, and public contracts. Follow these rules before making structural or interface changes.

## 1. Keep Modules Focused and Small

- **One responsibility per module**: Give each distinct feature or mechanism its own ES module (`src/feature.js` or `src/feature/index.js`). Do not pile unrelated logic into `index.js`, `app.js`, or a catch-all `utils.js`.
- **Watch file size**: If a single source file grows past ~350-450 lines, propose splitting it into smaller focused modules before adding more code.
- **Minimal exports (default to module-private)**:
  - Keep internal helpers unexported.
  - Export only the intentional public contract of a module.
  - Avoid blanket `export * from ...` barrel files that accidentally leak internals or create circular imports.
  - Avoid circular dependencies between modules; keep the dependency graph acyclic and easy to trace.

## 2. Stop and Ask First (Approval Gate)

Before writing code that does any of the following, **pause and present a short proposal** listing **what changes, why it is needed, and what it affects**. Wait for explicit user approval before proceeding:

1. **Public API & contract changes**: Adding, renaming, removing, or changing the parameters, return shape, or behavior of any `export`ed function, class, constant, `@typedef`, CLI option, config key, or HTTP/IPC endpoint.
2. **Structure changes**: Moving files, reorganizing folders, or changing dependency directions between modules.
3. **New npm dependencies**: Adding, upgrading, or replacing any package in `package.json`. Always check first whether Node.js built-ins (`node:fs/promises`, `node:path`, `node:url`, `node:crypto`, `node:util`, `node:test`, `fetch`) can handle it cleanly.
4. **High-risk escape hatches**: Using `eval`, `new Function`, shell execution (`child_process.exec`), mutating globals/prototypes, or suppressing checks (`eslint-disable`, `@ts-ignore`, `@ts-expect-error`).

## 3. Stay in Your Lane (No Drive-By Refactors)

- Only touch files directly required for the current task.
- Do not rename, reformat, or "clean up" unrelated modules on your own.
- If you notice a bug or design issue outside your task scope, leave the code alone and add a short **"Suggested Follow-Ups"** note at the end of your reply.

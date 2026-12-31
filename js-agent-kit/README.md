# JS / Node.js Agent Engineering Kit

A lightweight, human-readable rule set for collaborating with AI coding agents on JavaScript and Node.js projects.
The goal is simple: **you own the architecture and public contracts; the agent writes clean, well-documented, well-tested JS inside those boundaries.**

## What's Inside

```text
js-agent-kit/
├── AGENTS.md                                 # Top-level instructions & workflow index
├── eslint.config.mjs                         # ESLint 9+ flat config (strict in src/, relaxed in tests)
├── jsconfig.json                             # Enables `tsc --noEmit` static type checking via JSDoc
├── .prettierrc.json                          # Deterministic formatting (explicit semicolons, etc.)
├── package-scripts-snippet.json              # Ready-to-paste scripts & ESM settings for package.json
├── scripts/
│   ├── pre-commit                            # Git pre-commit hook (fmt, lint, typecheck, tests)
│   └── install-hook.sh                       # Backs up any existing hook and installs pre-commit
└── .agents/
    └── skills/
        ├── js-arch-guard/SKILL.md            # Module boundaries, minimal exports, approval gate
        ├── js-craft-docs/SKILL.md            # Mandatory JSDoc, safe async/errors, boring readable JS
        ├── js-testing-discipline/SKILL.md    # Colocated *.test.js, edge cases, anti-cheat rules
        └── js-precommit-gate/SKILL.md        # Format, lint, JSDoc typecheck, tests, and diff check
```

## Quick Setup (in Your JS / Node.js Repo)

1. **Copy the agent instructions, skills, and lint/type configs** into your project root:
   ```bash
   cp AGENTS.md eslint.config.mjs jsconfig.json .prettierrc.json /path/to/your-repo/
   cp -r .agents /path/to/your-repo/
   ```
2. **Merge `package-scripts-snippet.json`** into your project's `package.json` (`"type": "module"`, `"engines"`, and `"scripts"`).
3. **Install dev tooling** (zero runtime dependencies added; Node's built-in `node --test` handles testing):
   ```bash
   npm install --save-dev eslint @eslint/js prettier typescript
   ```
   *(Optional: If you want zero devDependencies at all, `node --test` and the `SKILL.md` rules still work standalone; `scripts/pre-commit` skips any script not defined in `package.json`.)*
4. **Install the Git pre-commit hook**:
   ```bash
   cp -r scripts /path/to/your-repo/
   cd /path/to/your-repo && ./scripts/install-hook.sh
   ```

## Using Alongside `rust-agent-kit` (Polyglot Repos or Global Skills)

All skill names are prefixed with `js-` (`js-arch-guard`, `js-craft-docs`, `js-testing-discipline`, `js-precommit-gate`), so they sit cleanly side by side with `rust-*` skills in the same `.agents/skills/` or `~/.agents/skills/` directory without naming conflicts.

## How to Customize

Every `SKILL.md` is written in plain English. Edit any rule directly—for example, allow `console.log` in CLI tools inside `eslint.config.mjs`, or swap `node --test` for `vitest` in `package.json`.

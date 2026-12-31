# Rust Agent Engineering Kit

A lightweight, human-readable rule set for collaborating with AI coding agents on Rust projects.
The goal is simple: **you own the architecture and public contracts; the agent writes clean, well-tested implementation code.**

## What's Inside

```text
rust-agent-kit/
├── AGENTS.md                                   # Top-level instructions & workflow index
├── cargo-lints.toml                            # Compiler & Clippy lints to paste into Cargo.toml
├── clippy.toml                                 # Lets unit tests use unwrap()/expect() cleanly
├── scripts/
│   ├── pre-commit                              # Local git pre-commit verification hook
│   └── install-hook.sh                         # Copies pre-commit into .git/hooks/
└── .agents/
    └── skills/
        ├── rust-arch-guard/SKILL.md            # Module boundaries & human approval gate
        ├── rust-craft-docs/SKILL.md            # Plain readable Rust & mandatory doc comments
        ├── rust-testing-discipline/SKILL.md    # Inline unit tests & anti-cheat rules
        └── rust-precommit-gate/SKILL.md        # Format, lint, doc, and test gate before commit
```

## Quick Setup (in Your Rust Repo)

1. **Copy the agent instructions and skills** into your project root (or link `.agents/skills/*` into your shared skills folder):
   ```bash
   cp AGENTS.md clippy.toml /path/to/your-repo/
   cp -r .agents /path/to/your-repo/
   ```
2. **Add the compiler lints** from `cargo-lints.toml` to your project's `Cargo.toml`.
3. **Install the Git pre-commit hook**:
   ```bash
   cp -r scripts /path/to/your-repo/
   cd /path/to/your-repo && ./scripts/install-hook.sh
   ```

## How to Customize

Every `SKILL.md` is written in plain English. Edit any rule directly—for example, adjust the file length limit in `rust-arch-guard`, or relax `missing_docs` in `cargo-lints.toml` for private binaries.

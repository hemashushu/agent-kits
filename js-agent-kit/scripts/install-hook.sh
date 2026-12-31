#!/usr/bin/env bash
# Installs scripts/pre-commit into the local .git/hooks/ directory.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || true)"

if [[ -z "${REPO_ROOT}" ]]; then
  echo "Error: Run this script from inside a Git repository."
  exit 1
fi

HOOK_SRC="${SCRIPT_DIR}/pre-commit"
HOOK_DST="${REPO_ROOT}/.git/hooks/pre-commit"

if [[ -f "${HOOK_DST}" ]]; then
  BACKUP="${HOOK_DST}.bak.$(date +%Y%m%d%H%M%S)"
  cp "${HOOK_DST}" "${BACKUP}"
  echo "Existing pre-commit hook backed up to: ${BACKUP}"
fi

cp "${HOOK_SRC}" "${HOOK_DST}"
chmod +x "${HOOK_DST}"
echo "Installed JS/Node pre-commit hook at: ${HOOK_DST}"

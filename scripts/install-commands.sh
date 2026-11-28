#!/usr/bin/env bash
# Install the /add-exhibit and /update-exhibit Claude Code commands for this user,
# and point them at this portfolio clone.
# Run from anywhere:  bash scripts/install-commands.sh
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLAUDE_DIR="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
mkdir -p "$CLAUDE_DIR/commands"

for cmd in add-exhibit update-exhibit; do
  src="$REPO/claude-commands/$cmd.md"
  dest="$CLAUDE_DIR/commands/$cmd.md"
  if [ -f "$dest" ] && ! cmp -s "$src" "$dest"; then
    cp "$dest" "$dest.bak"
    echo "Backed up your existing $cmd.md to $dest.bak"
  fi
  cp "$src" "$dest"
  echo "Installed /$cmd  →  $dest"
done

printf '{\n  "PORTFOLIO_PATH": "%s"\n}\n' "$REPO" > "$CLAUDE_DIR/portfolio.json"
echo "Wrote $CLAUDE_DIR/portfolio.json  (PORTFOLIO_PATH=$REPO)"

if [ ! -d "$REPO/node_modules" ]; then
  echo "Installing dependencies…"
  (cd "$REPO" && npm install)
fi
echo "Making sure a browser for screenshots is installed (no-op if it already is)…"
(cd "$REPO" && npx playwright install chromium >/dev/null) || echo "  Skipped: run 'npx playwright install chromium' later to enable screenshots."

echo
echo "Done. In any project folder, run Claude Code and type /add-exhibit"
echo "(or /add-exhibit https://claude.ai/... for an artifact)."

#!/bin/bash
# ============================================================
#  Publish Evan's Code to GitHub.
#  Double-click this file. It will:
#    1. Install the GitHub tool if it's not already there.
#    2. Sign you in to GitHub (one time, in your browser).
#    3. Create the "Evans-Platform" repo and upload the site.
#  Run it again any time you change the site to publish updates.
# ============================================================

set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "======================================"
echo "  Publishing Evan's Code to GitHub"
echo "======================================"
echo

# --- make sure git knows who you are -------------------------------
git config --get user.name  >/dev/null 2>&1 || git config user.name  "Evan Hinesman"
git config --get user.email >/dev/null 2>&1 || git config user.email "evan@evanscode.dev"

# --- find or install the GitHub tool (gh) --------------------------
GH="$(command -v gh || true)"
# reuse a copy downloaded by a previous run, if present
if [ -z "$GH" ]; then
  GH="$(find "$ROOT/.tools" -type f -name gh -path '*/bin/*' 2>/dev/null | head -1)"
  [ -n "$GH" ] && chmod +x "$GH"
fi
if [ -z "$GH" ]; then
  echo "Setting up the GitHub tool (one time)…"
  case "$(uname -m)" in
    arm64)  GHARCH="arm64" ;;
    x86_64) GHARCH="amd64" ;;
    *)      GHARCH="amd64" ;;
  esac
  TOOLS="$ROOT/.tools"
  mkdir -p "$TOOLS"
  URL="$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest \
        | grep -o "https://[^\"]*_macOS_${GHARCH}\.zip" | head -1)"
  if [ -z "$URL" ]; then
    echo
    echo "Could not download the GitHub tool. Check your internet and try again."
    echo "Press any key to close."; read -n 1 -s; exit 1
  fi
  curl -fsSL "$URL" -o "$TOOLS/gh.zip"
  unzip -oq "$TOOLS/gh.zip" -d "$TOOLS"
  rm -f "$TOOLS/gh.zip"
  GH="$(find "$TOOLS" -type f -name gh -path '*/bin/*' | head -1)"
  chmod +x "$GH"
  echo "Done."
  echo
fi

# --- sign in if needed ---------------------------------------------
if ! "$GH" auth status >/dev/null 2>&1; then
  echo "Let's sign you in to GitHub."
  echo "A code will appear below — copy it, then your browser will open to paste it."
  echo
  "$GH" auth login --hostname github.com --git-protocol https --web
  echo
fi

USERNAME="$("$GH" api user --jq .login 2>/dev/null || echo "")"

# --- commit anything new -------------------------------------------
git add -A
if ! git diff --cached --quiet 2>/dev/null; then
  git commit -q -m "Update Evan's Code site"
fi
git branch -M main 2>/dev/null || true

# --- create the repo (first run) or just push updates --------------
if git remote get-url origin >/dev/null 2>&1; then
  echo "Publishing your changes…"
  git push -u origin main
else
  echo "Creating the Evans-Platform repo and uploading the site…"
  "$GH" repo create Evans-Platform --public --source=. --remote=origin --push
fi

echo
echo "======================================"
echo "  Done. Your code is on GitHub."
echo "======================================"
if [ -n "$USERNAME" ]; then
  echo "Repo:  https://github.com/$USERNAME/Evans-Platform"
  echo
  echo "To turn on the FREE live website:"
  echo "  1. Open the repo link above"
  echo "  2. Settings -> Pages"
  echo "  3. Source: 'Deploy from a branch', branch 'main', folder '/ (root)', Save"
  echo "  4. Wait ~1 min, then visit:"
  echo "     https://$USERNAME.github.io/Evans-Platform/"
fi
echo
echo "Press any key to close."
read -n 1 -s

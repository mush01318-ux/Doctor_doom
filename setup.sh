#!/usr/bin/env bash
# PROJECT-TEMP frontend setup: install dependencies and start the dev server.
# Usage: ./setup.sh [port]   (default port 5173)
set -e
cd "$(dirname "$0")"

PORT="${1:-5173}"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js not found. Install Node 18+ from https://nodejs.org and re-run."
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "npm not found. It normally ships with Node.js — reinstall Node and re-run."
  exit 1
fi

echo "Node $(node --version) · npm $(npm --version)"
echo "Installing dependencies (into ./node_modules only)..."
npm install

# Some npm setups block install scripts; esbuild needs its postinstall to run.
npm install-scripts approve esbuild >/dev/null 2>&1 || true
if [ ! -x node_modules/.bin/vite ]; then
  echo "Vite binary missing after install — rebuilding esbuild..."
  npm rebuild esbuild || true
fi

echo ""
echo "Starting dev server at http://localhost:${PORT}/  (Ctrl+C to stop)"
echo "Demo login: any valid +91 mobile number, OTP 123456"
exec npm run dev -- --port "$PORT"

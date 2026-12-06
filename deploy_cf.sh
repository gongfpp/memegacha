#!/usr/bin/env bash
set -euo pipefail

# One-click deploy MEMEGACHA to Cloudflare Pages + D1
# Prerequisite: run `npx wrangler login` once in your terminal.
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "1) Checking Cloudflare Wrangler auth..."
npx wrangler whoami

if grep -q "REPLACE_WITH_YOUR_D1_DATABASE_ID" wrangler.toml; then
  echo "2) Creating Cloudflare D1 database 'meme1b-db'..."
  OUT=$(npx wrangler d1 create meme1b-db 2>&1 || true)
  echo "$OUT"
  DB_ID=$(echo "$OUT" | grep -oE '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}' | head -n 1 || true)
  if [ -n "$DB_ID" ]; then
    sed -i '' "s/REPLACE_WITH_YOUR_D1_DATABASE_ID/$DB_ID/" wrangler.toml
    echo "   -> Updated wrangler.toml with database_id=$DB_ID"
  else
    echo "   -> If meme1b-db already exists, run 'npx wrangler d1 list' and paste its UUID into wrangler.toml."
  fi
fi

echo "3) Applying D1 schema..."
npx wrangler d1 execute meme1b-db --remote --file=./schema.sql || true

echo "4) Deploying to Cloudflare Pages (project: meme1b)..."
npx wrangler pages deploy . --project-name meme1b --branch production

echo ""
echo "Done! Site: https://meme1b.gongfpp.com"
echo "  Custom domain meme1b.gongfpp.com is bound to the production environment."
echo "  D1 binding DB -> meme1b-db is configured in Settings > Bindings."
echo "  Note: deploy with --branch production; using another branch creates a Preview deployment."

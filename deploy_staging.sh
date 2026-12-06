#!/usr/bin/env bash
set -euo pipefail

# Deploy MEMEGACHA staging/test build to Cloudflare Pages (staging branch -> .icu domain)
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "1) Checking Cloudflare Wrangler auth..."
npx wrangler whoami

echo "2) Deploying staging build to Cloudflare Pages (project: meme1b, branch: staging)..."
npx wrangler pages deploy . --project-name meme1b --branch staging

echo ""
echo "Done! Staging build deployed to branch 'staging' (.icu test environment)."

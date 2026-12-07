#!/usr/bin/env bash
# Build the GitHub Pages preview (razilue.github.io/liveflolife-site) and push it
# to the gh-pages branch. Production is Vercel, deployed from `main` automatically.
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
SITE_URL=https://razilue.github.io BASE_PATH=/liveflolife-site npx astro build

tmp=$(mktemp -d)
git clone -q -b gh-pages --depth 1 "$(git remote get-url origin)" "$tmp"
find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R dist/. "$tmp"/
touch "$tmp/.nojekyll"
# gh-pages holds built files only (no package.json), so Vercel must never try to build it.
cat > "$tmp/vercel.json" <<'JSON'
{ "git": { "deploymentEnabled": false } }
JSON
git -C "$tmp" add -A
git -C "$tmp" commit -qm "Deploy preview: $(git rev-parse --short HEAD)" || { echo "Nothing to deploy"; exit 0; }
git -C "$tmp" push -q origin gh-pages
rm -rf "$tmp"
echo "Preview deployed: https://razilue.github.io/liveflolife-site/"

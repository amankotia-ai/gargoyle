#!/bin/zsh
# Publishes a review copy of the site to GitHub Pages: https://amankotia-ai.github.io/gargoyle/
#
#   scripts/deploy-pages.sh            (push access to github.com/amankotia-ai/gargoyle required)
#
# Builds the full pre-rendered site under the /gargoyle/ sub-path (BASE_PATH, see vite.config.ts) and force-pushes
# the result to the gh-pages branch, which Pages serves. The review copy is kept out of search (noindex on every
# page) and tells Vercel not to build the branch. Production is unchanged: it still builds from the root on Vercel.
set -e
ROOT=${0:A:h:h}
REMOTE=${REMOTE:-https://github.com/amankotia-ai/gargoyle.git}
OUT=$(mktemp -d)
cd "$ROOT"
BASE_PATH=/gargoyle/ npm run build
cp -R dist/. "$OUT"/
# Paths with no page of their own (/account, /design-system) load the app shell, which routes on the client.
cp "$OUT/index.html" "$OUT/404.html"
find "$OUT" -name '*.html' -exec perl -0pi -e 's#<meta charset="UTF-8" />#<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />#' {} +
touch "$OUT/.nojekyll"
print '{ "git": { "deploymentEnabled": false } }' > "$OUT/vercel.json"
REV=$(git rev-parse --short HEAD)
BRANCH=$(git rev-parse --abbrev-ref HEAD)
cd "$OUT"
git init -q -b gh-pages
git add -A
git commit -qm "Review build of $BRANCH at $REV"
git push -f "$REMOTE" gh-pages
print "Published $BRANCH at $REV to gh-pages: https://amankotia-ai.github.io/gargoyle/"

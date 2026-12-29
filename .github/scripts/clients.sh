#!/usr/bin/env bash
set -euo pipefail
(cd downloads && sha256sum -c SHA256SUMS)
test -s DraBornLands/dist/index.html
for game in DraBornVerse DraBornRunner DraBornPlatform DraBornLand DraBornRun DraBornWorld DraBornCraft; do
  echo "::group::$game"
  (
    cd "$game"
    npm ci --no-audit --no-fund
    npm test
    case "$game" in
      DraBornWorld) test -s web/index.html ;;
      DraBornCraft)
        node scripts/release.mjs
        git add -f -A release/web yayin/manifest.json yayin/game.html ;;
      DraBornRun)
        node tools/version.mjs --check || npm run build
        node tools/version.mjs --check
        git add -A dist ;;
      *)
        export GITHUB_SHA="$(git rev-parse "HEAD:$game/src")"
        npm run build
        test -s dist/index.html
        git add -f -A dist ;;
    esac
  )
  echo "::endgroup::"
done

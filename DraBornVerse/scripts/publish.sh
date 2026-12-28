#!/usr/bin/env bash
set -euo pipefail
test -s dist/client.json
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
if git ls-remote --exit-code origin refs/heads/client >/dev/null; then
 git fetch --depth=1 origin client
 git worktree add --detach out/publish FETCH_HEAD
 git -C out/publish rm -rq --ignore-unmatch .
else
 git worktree add --detach out/publish HEAD
 git -C out/publish switch --orphan client
fi
cp -R dist/. out/publish/
git -C out/publish add -f .
git -C out/publish diff --cached --quiet || git -C out/publish commit -m "Publish ${GITHUB_SHA:-local} for Android and web"
git -C out/publish push origin HEAD:client

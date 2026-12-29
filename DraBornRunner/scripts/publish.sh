#!/usr/bin/env bash
set -euo pipefail
test -s dist/manifest.json
# Use a temporary index, leaving both the source checkout and its index intact.
base=$(git ls-remote origin refs/heads/client | cut -f1)
args=()
if [[ -n "$base" ]]; then
 git fetch --no-tags origin refs/heads/client
 args=(-p "$base")
fi
gitdir=$(git rev-parse --absolute-git-dir)
idx="$gitdir/client-index-$$"
trap 'rm -f "$idx"' EXIT
export GIT_INDEX_FILE="$idx"
git --git-dir="$gitdir" --work-tree="$PWD/dist" read-tree --empty
(cd dist && git --git-dir="$gitdir" --work-tree="$PWD" add -f -- .)
tree=$(git write-tree)
if [[ -n "$base" && "$(git rev-parse "$base^{tree}")" == "$tree" ]]; then echo "Sürüm zaten güncel"; exit 0; fi
commit=$(git -c user.name='DraBorn Runner' -c user.email='DrabornEagle@users.noreply.github.com' commit-tree "$tree" "${args[@]}" -m "Web client from $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/client"

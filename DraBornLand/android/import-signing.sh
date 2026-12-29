#!/usr/bin/env bash
# Import both GitHub Actions secrets from a private backup, never from Git.
set -euo pipefail
umask 077
backup=${1:?Yedek ZIP dosyasının yolunu girin.}
repo=DrabornEagle/DraBornGames
[[ -f "$backup" ]]
gh api "repos/$repo/actions/secrets/public-key" > /dev/null
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
for file in drabornland.p12 password.txt; do
  unzip -p "$backup" "$file" > "$tmp/$file"
  [[ -s "$tmp/$file" ]]
done
cert=$(openssl pkcs12 -in "$tmp/drabornland.p12" -passin "file:$tmp/password.txt" -clcerts -nokeys |
  openssl x509 -outform der | sha256sum | cut -d' ' -f1)
[[ "$cert" == ec0cbf3c0a8e0f99ff9500d434bb20d56d633afd168e95612c529f4542686ce3 ]] || {
  echo 'Bu anahtar v0.1 imzasıyla eşleşmiyor.' >&2
  exit 1
}
base64 < "$tmp/drabornland.p12" | tr -d '\r\n' | gh secret set DRABORNLAND_KEYSTORE_BASE64 --repo "$repo"
tr -d '\r\n' < "$tmp/password.txt" | gh secret set DRABORNLAND_KEYSTORE_PASSWORD --repo "$repo"
echo 'DraBorn Land imzalama anahtarı GitHub Actions için tanımlandı.'

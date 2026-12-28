#!/usr/bin/env bash
# Require the original update identity; a debug key cannot update an existing install.
set -euo pipefail
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
tools="$sdk/build-tools/35.0.0"
dir=${DRA_SIGN_DIR:?DRA_SIGN_DIR gerekli. android/README.md dosyasına bakın.}
input=${1:?İmzasız paket gerekli.}
[[ "$input" == *-unsigned.apk ]]
output="${input%-unsigned.apk}.apk"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
"$tools/apksigner" sign --ks "$dir/drabornland.p12" --ks-key-alias drabornland \
  --ks-pass "file:$dir/password.txt" --v4-signing-enabled false --out "$tmp/app.apk" "$input"
cert=$("$tools/apksigner" verify --print-certs "$tmp/app.apk")
grep -Fq 'certificate SHA-256 digest: ec0cbf3c0a8e0f99ff9500d434bb20d56d633afd168e95612c529f4542686ce3' <<< "$cert" || {
  echo 'İmza v0.1 sertifikasıyla eşleşmiyor.' >&2
  exit 1
}
"$tools/zipalign" -c 4 "$tmp/app.apk"
mv "$tmp/app.apk" "$output"
(cd "$(dirname "$output")" && sha256sum "$(basename "$output")" > "$(basename "$output").sha256")
echo "İmza doğrulandı: $output"

#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_HOME:?Android SDK konumunu ayarla}"
: "${DBW_STORE:?Özel PKCS12 dosyasının mutlak yolunu ayarla}"
: "${DBW_STORE_PASS:?İmza parolasını ayarla}"
BT="${BUILD_TOOLS:-$ANDROID_HOME/build-tools/36.0.0}"
JAR="${ANDROID_JAR:-$ANDROID_HOME/platforms/android-36/android.jar}"
out="$(mktemp -d "$PWD/build.XXXXXXXX")"
trap 'rm -rf -- "$out"' EXIT
mkdir -p "$out/classes" "$out/dex" ../release
"$BT/aapt2" compile --dir res -o "$out/res.zip"
"$BT/aapt2" link -o "$out/base.apk" -I "$JAR" --manifest AndroidManifest.xml -A ../web "$out/res.zip"
if [[ -n "${ECJ_JAR:-}" ]]; then
 java -jar "$ECJ_JAR" -1.8 -proc:none -bootclasspath "$JAR" -d "$out/classes" src/*.java
else
 javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$JAR" -d "$out/classes" src/*.java
fi
"$BT/d8" --release --min-api 26 --lib "$JAR" --output "$out/dex" "$out"/classes/com/draborneagle/drabornworld/*.class
(cd "$out/dex" && zip -q -0 "$out/base.apk" classes.dex)
"$BT/zipalign" -f 4 "$out/base.apk" "$out/ready.apk"
dest=../release/DraBornWorld-v0.1.apk
"$BT/apksigner" sign --ks "$DBW_STORE" --ks-key-alias drabornworld --ks-pass env:DBW_STORE_PASS --v4-signing-enabled false --out "$dest" "$out/ready.apk"
"$BT/apksigner" verify --verbose --print-certs "$dest"
"$BT/aapt" dump badging "$dest" | head -n 12 || true
(cd ../release && sha256sum DraBornWorld-v0.1.apk > SHA256SUMS)

#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${DBR_KEYSTORE:?Özel JKS dosyasının yolu gerekli}"
: "${DBR_PASSWORD_FILE:?Parola dosyasının yolu gerekli}"
BT="${BUILD_TOOLS:-${ANDROID_HOME:-}/build-tools/35.0.0}"
API="${ANDROID_JAR:-${ANDROID_HOME:-}/platforms/android-35/android.jar}"
if [[ ! -f dist/manifest.json ]]; then npm run build; fi
build=$(mktemp -d "$PWD/out/android-XXXXXXXX" 2>/dev/null || (mkdir -p out && mktemp -d "$PWD/out/android-XXXXXXXX"))
trap 'rm -rf "$build"' EXIT
mkdir -p "$build/res/drawable-nodpi" "$build/classes" "$build/dex"
cp public/icon.png "$build/res/drawable-nodpi/runner.png"
"$BT/aapt2" compile --dir "$build/res" -o "$build/res.zip"
"$BT/aapt2" link -I "$API" --manifest android/AndroidManifest.xml -A dist -o "$build/app.apk" "$build/res.zip"
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$API:$BT/core-lambda-stubs.jar" -d "$build/classes" android/Runner.java
"$BT/d8" --min-api 26 --lib "$API" --output "$build/dex" "$build"/classes/com/draborneagle/drabornrunner/*.class
(cd "$build/dex" && zip -q "$build/app.apk" classes.dex)
"$BT/zipalign" -f -p 4 "$build/app.apk" "$build/aligned.apk"
"$BT/apksigner" sign --ks "$DBR_KEYSTORE" --ks-key-alias drabornrunner --ks-pass "file:$DBR_PASSWORD_FILE" --out out/DraBornRunner.apk "$build/aligned.apk"
"$BT/apksigner" verify --verbose --print-certs out/DraBornRunner.apk
"$BT/aapt" dump badging out/DraBornRunner.apk | grep -E 'package:|sdkVersion|targetSdkVersion|launchable-activity'
(cd out && sha256sum DraBornRunner.apk > DraBornRunner.apk.sha256)

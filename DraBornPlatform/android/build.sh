#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${KEYSTORE:?Supply the private P12 path}" "${PASS_FILE:?Supply its password file}"
TOOLS=${TOOLS:-"${ANDROID_HOME:?}/build-tools/35.0.0"}
PLATFORM=${PLATFORM:-"${ANDROID_HOME:?}/platforms/android-35/android.jar"}
OUT="$PWD/build/android"
mkdir -p "$OUT"
TEMP=$(mktemp -d "$OUT/work.XXXXXX")
trap 'rm -rf "$TEMP"' EXIT
mkdir -p "$TEMP/classes" "$TEMP/assets"
cp -R dist/. "$TEMP/assets/"
cp android/loader.html "$TEMP/assets/"
"$TOOLS/aapt" package -f -M android/AndroidManifest.xml -S android/res -A "$TEMP/assets" -I "$PLATFORM" -F "$TEMP/base.apk"
if [[ -n "${ECJ:-}" ]]; then
 java -jar "$ECJ" -1.8 -proc:none -bootclasspath "$PLATFORM:$TOOLS/core-lambda-stubs.jar" -d "$TEMP/classes" android/GameActivity.java
else
 javac --release 8 -encoding UTF-8 -classpath "$PLATFORM" -d "$TEMP/classes" android/GameActivity.java
fi
"$TOOLS/d8" --release --min-api 26 --lib "$PLATFORM" --output "$TEMP" "$TEMP"/classes/com/draborneagle/platform/*.class
(cd "$TEMP" && zip -q base.apk classes.dex)
"$TOOLS/zipalign" -f -p 4 "$TEMP/base.apk" "$TEMP/aligned.apk"
"$TOOLS/apksigner" sign --ks "$KEYSTORE" --ks-key-alias drabornplatform --ks-pass "file:$PASS_FILE" --out "$OUT/DraBornPlatform.apk" "$TEMP/aligned.apk"
"$TOOLS/apksigner" verify --verbose --print-certs "$OUT/DraBornPlatform.apk"
"$TOOLS/aapt" dump badging "$OUT/DraBornPlatform.apk" | sed -n "1,16p"

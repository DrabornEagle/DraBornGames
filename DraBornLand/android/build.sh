#!/usr/bin/env bash
# Run after npm run build. Package only the compiled client, never the working tree.
set -euo pipefail
cd "$(dirname "$0")"
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
tools="$sdk/build-tools/35.0.0"
api="$sdk/platforms/android-35/android.jar"
web=${DRA_WEB_DIST:-../dist}
[[ -f "$api" && -x "$tools/aapt2" ]] || {
  echo 'ANDROID_HOME içinde Android SDK 35 ve Build Tools 35.0.0 gerekli.' >&2
  exit 1
}
[[ -s "$web/index.html" ]] || { echo 'Önce npm run build çalıştırın.' >&2; exit 1; }
version=$(sed -n 's/.*android:versionName="\([^"]*\)".*/\1/p' AndroidManifest.xml)
[[ "$version" =~ ^[0-9]+\.[0-9]+(\.[0-9]+)?$ ]] || exit 1
out="build/DraBornLand-v$version"
mkdir -p build
work=$(mktemp -d "$PWD/build/work.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir "$work/classes" "$work/dex"
cat > "$work/BuildInfo.java" <<JAVA
package com.draborneagle.drabornland;
final class BuildInfo { static final String VERSION = "$version"; }
JAVA
"$tools/aapt2" compile --dir res -o "$work/res.zip"
"$tools/aapt2" link -I "$api" --manifest AndroidManifest.xml -A "$web" \
  -0 mp3 -0 ogg -0 webp -o "$work/base.apk" "$work/res.zip"
javac -source 8 -target 8 -encoding UTF-8 -bootclasspath "$tools/core-lambda-stubs.jar:$api" -Xlint:-options \
  -d "$work/classes" "$work/BuildInfo.java" src/*.java
"$tools/d8" --release --min-api 26 --lib "$api" --output "$work/dex" \
  "$work/classes"/com/draborneagle/drabornland/*.class
(cd "$work/dex" && zip -q "$work/base.apk" classes.dex)
"$tools/zipalign" -f 4 "$work/base.apk" "$out-unsigned.apk"
"$tools/zipalign" -c 4 "$out-unsigned.apk"
unzip -p "$out-unsigned.apk" assets/index.html | cmp - "$web/index.html"
if [[ ${1:-} == --unsigned ]]; then
  echo "İmzasız paket: $out-unsigned.apk"
else
  bash sign.sh "$out-unsigned.apk"
fi

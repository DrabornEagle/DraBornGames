#!/usr/bin/env bash
# Run from repository root with JDK 17+ and SDK 35 build tools.
set -euo pipefail
: "${ANDROID_HOME:?Point ANDROID_HOME at the Android SDK}"
TOOLS="${TOOLS:-$ANDROID_HOME/build-tools/35.0.0}"
PLATFORM="${PLATFORM:-$ANDROID_HOME/platforms/android-35/android.jar}"
export PATH="$JAVA_HOME/bin:$TOOLS:$PATH"
test -f dist/client.json || npm run build
OUT="$PWD/out/android"
mkdir -p "$OUT/classes" "$OUT/dex"
aapt2 compile --dir android/res -o "$OUT/res.zip"
aapt2 link -I "$PLATFORM" --manifest android/AndroidManifest.xml -A dist -o "$OUT/base.apk" "$OUT/res.zip"
javac --release 11 -encoding UTF-8 -classpath "$PLATFORM" -d "$OUT/classes" android/src/com/draborneagle/verse/*.java
d8 --lib "$PLATFORM" --min-api 26 --output "$OUT/dex" "$OUT"/classes/com/draborneagle/verse/*.class
(cd "$OUT/dex" && zip -q -0 "$OUT/base.apk" classes.dex)
zipalign -f 4 "$OUT/base.apk" "$OUT/unsigned.apk"
if [ -n "${VERSE_KEYSTORE:-}" ]; then
  APK="out/DraBornVerse-v0.1.1.apk"
  apksigner sign --ks "$VERSE_KEYSTORE" --ks-key-alias drabornverse --ks-pass "file:$VERSE_PASSWORD_FILE" --out "$APK" "$OUT/unsigned.apk"
  apksigner verify --print-certs --verbose "$APK"
  aapt dump badging "$APK" | head -n 4 || true
  (cd out && sha256sum DraBornVerse-v0.1.1.apk > DraBornVerse-v0.1.1.apk.sha256)
else
  echo "Unsigned APK at $OUT/unsigned.apk"
fi

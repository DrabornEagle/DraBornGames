#!/usr/bin/env bash
# İmzalı APK üretir: yayin/DraBornCraft.apk
# Gerekli ortam değişkenleri: DBC_KEYSTORE (dosya yolu), DBC_KEYSTORE_PASS, DBC_KEY_ALIAS (varsayılan: draborncraft)
set -euo pipefail
cd "$(dirname "$0")/.."
: "${DBC_KEYSTORE:?DBC_KEYSTORE tanımlı değil}" "${DBC_KEYSTORE_PASS:?DBC_KEYSTORE_PASS tanımlı değil}"
export ANDROID_HOME="${ANDROID_HOME:-/opt/android-sdk}" NODE_ENV=production
node scripts/sync.mjs
npx expo prebuild -p android --clean --no-install
cd android
# --rerun: Gradle game.html değişikliğini görmediği için paket adımı her seferinde yenilenir
./gradlew :app:createBundleReleaseJsAndAssets --rerun assembleRelease --no-daemon --console=plain \
  -Pandroid.injected.signing.store.file="$DBC_KEYSTORE" \
  -Pandroid.injected.signing.store.password="$DBC_KEYSTORE_PASS" \
  -Pandroid.injected.signing.key.alias="${DBC_KEY_ALIAS:-draborncraft}" \
  -Pandroid.injected.signing.key.password="$DBC_KEYSTORE_PASS"
mkdir -p ../../yayin
cp app/build/outputs/apk/release/app-release.apk "../../yayin/DraBornCraft.apk"
cd ..
# APK içindeki oyun ile derlenen oyun aynı mı?
want=$(sha256sum < assets/game.html)
page=$(unzip -Z1 ../yayin/DraBornCraft.apk | grep -E '^res/.*\.html$' | head -1)
[ "$(unzip -p ../yayin/DraBornCraft.apk "$page" | sha256sum)" = "$want" ] || { echo "HATA: APK içindeki oyun eski"; exit 1; }
ls -la ../yayin

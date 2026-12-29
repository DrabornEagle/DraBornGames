#!/usr/bin/env bash
set -euo pipefail
: "${STORE:?Original signing key missing}" "${PASSWORD:?Original password missing}"
umask 077
private=$(mktemp -d)
trap 'rm -rf "$private"' EXIT
printf %s "$STORE" | base64 -d > "$private/drabornland.p12"
printf %s "$PASSWORD" > "$private/password.txt"
unset STORE
key="$private/drabornland.p12"
pass="$private/password.txt"
cd "$GAME"
case "$GAME" in
  DraBornWorld)
    DBW_STORE="$key" DBW_STORE_PASS="$PASSWORD" bash android/build.sh
    apk=(release/DraBornWorld-v0.1.apk) ;;
  DraBornLand)
    bash android/build.sh --unsigned
    DRA_SIGN_DIR="$private" bash android/sign.sh android/build/*-unsigned.apk
    rm android/build/*-unsigned.apk
    apk=(android/build/*.apk) ;;
  DraBornPlatform)
    KEYSTORE="$key" PASS_FILE="$pass" npm run apk
    apk=(build/android/DraBornPlatform.apk) ;;
  DraBornVerse)
    VERSE_KEYSTORE="$key" VERSE_PASSWORD_FILE="$pass" bash android/build.sh
    apk=(out/DraBornVerse-*.apk) ;;
  DraBornRunner)
    DBR_KEYSTORE="$key" DBR_PASSWORD_FILE="$pass" bash scripts/android.sh
    apk=(out/DraBornRunner.apk) ;;
  DraBornCraft)
    DBC_KEYSTORE="$key" DBC_KEYSTORE_PASS="$PASSWORD" bash app/scripts/apk.sh
    node scripts/release.mjs
    git add -f yayin release/web
    apk=(yayin/DraBornCraft.apk) ;;
  DraBornRun)
    printf 'storeFile=%s\nstorePassword=%s\nkeyAlias=drabornrun\nkeyPassword=%s\n' "$key" "$PASSWORD" "$PASSWORD" > android/keystore.properties
    gradle -p android --no-daemon assembleSiteRelease
    rm android/keystore.properties
    node tools/release.mjs
    git add -f -A apk
    apk=(apk/*.apk) ;;
  *) exit 1 ;;
esac
unset PASSWORD
[[ ${#apk[@]} == 1 && -s "$apk" ]]
tools="$ANDROID_HOME/build-tools/36.0.0"
original="../downloads/$GAME.apk"
cert() { "$tools/apksigner" verify --print-certs "$1" | awk '/^Signer #[0-9]+ certificate SHA-256 digest:/{print $NF}'; }
metadata() { "$tools/aapt" dump badging "$1" | sed -n "s/^package: name='\([^']*\)' versionCode='\([0-9]*\)' versionName='\([^']*\)'.*/\1 \2 \3/p"; }
previous=$(cert "$original")
current=$(cert "$apk")
[[ -n "$previous" && "$previous" == "$current" ]] || { echo 'İmza uyuşmuyor'; exit 1; }
read -r oldId oldCode oldName <<< "$(metadata "$original")"
read -r appId code version <<< "$(metadata "$apk")"
[[ -n "$appId" && "$oldId" == "$appId" && "$code" =~ ^[0-9]+$ && "$oldCode" =~ ^[0-9]+$ ]]
if [[ $PUBLISH == true && $code -le $oldCode ]]; then echo 'Önce versionCode değerini artırın'; exit 1; fi
cp "$apk" "$original"
cd ../downloads
if [[ $GAME == DraBornLand ]]; then
  node -e "const fs=require('fs'),file='DraBornLand.json',data=require('./'+file);data.tag_name='v'+process.argv[1];fs.writeFileSync(file,JSON.stringify(data,null,2)+'\\n')" "$version"
  git add DraBornLand.json
fi
sha256sum *.apk > SHA256SUMS
sha256sum -c SHA256SUMS
git add -f "$GAME.apk" SHA256SUMS

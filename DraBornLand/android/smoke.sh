#!/usr/bin/env bash
# Disposable Android 15 emulator only. The test never signs in or writes to a live world.
set -euo pipefail
mkdir -p screenshots
timeout 100 adb wait-for-device
for n in {1..90}; do
  if [[ "$(adb shell getprop sys.boot_completed | tr -d '\r')" == 1 ]]; then break; fi
  sleep 2
done
[[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" == 1 ]]
adb shell input keyevent 82
adb shell wm size 540x1080
adb shell wm density 160
adb install -r "$1"
adb shell am start -W -n com.draborneagle.drabornland/.GameActivity
sleep 9
adb exec-out screencap -p > screenshots/launcher.png
adb shell input tap 255 380
sleep 2
adb exec-out screencap -p > screenshots/character.png
adb shell input tap 540 403
sleep 15
adb exec-out screencap -p > screenshots/game.png
adb shell input keyevent KEYCODE_E
sleep 4
adb exec-out screencap -p > screenshots/quest.png
adb shell pidof com.draborneagle.drabornland
python3 - <<'PY'
from PIL import Image,ImageChops,ImageStat
def frame(name):
    image=Image.open("screenshots/"+name+".png").convert("RGB")
    print(name,image.size,ImageStat.Stat(image).stddev)
    assert image.size==(1080,540)
    return image
a,b,c,d=map(frame,["launcher","character","game","quest"])
assert min(ImageStat.Stat(c).stddev)>24, "Expected a rendered scene"
for before,after in [(a,b),(b,c),(c,d)]:
    assert sum(ImageStat.Stat(ImageChops.difference(before,after)).mean)>27, "Screen transition missing"
PY

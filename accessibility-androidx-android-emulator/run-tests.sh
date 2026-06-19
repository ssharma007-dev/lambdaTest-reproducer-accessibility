#!/usr/bin/env bash
set -e

echo "▶ Setting font scale: 1.0 (normal)"
adb shell settings put system font_scale 1.0
sleep 1
npx wdio run ./wdio.conf.js --spec ./test/specs/accessibility-normal-font.spec.js

echo "▶ Setting font scale: 2.0 (maximum)"
adb shell settings put system font_scale 2.0
sleep 1
npx wdio run ./wdio.conf.js --spec ./test/specs/accessibility-large-font.spec.js

echo "▶ Restoring font scale: 1.0 (normal)"
adb shell settings put system font_scale 1.0

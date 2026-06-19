# Accessibility Font-Size Reproducer

Minimal reproducer for LambdaTest support: demonstrates Dynamic Type font-size injection via
`mobile: launchApp` launch arguments on iOS, and font-scale changes via `adb` on Android.
Tests capture screenshots at normal and Accessibility-XXX-Large font scale to make the
difference visible.

---

## Run commands at a glance

| Environment | Platform | Command |
|-------------|----------|---------|
| Local iOS Simulator | iOS | `cd accessibility-uikit-ios-emulator && npm test` |
| Local Android Emulator | Android | `cd accessibility-androidx-android-emulator && npm test` |
| LambdaTest real device | iOS | `cd accessibility-uikit-ios-realdevice && npm run test:lambdatest` |
| Perfecto real device | iOS | `cd accessibility-uikit-ios-realdevice && npm run test:perfecto` |

---

## Project structure

```
.
├── ios-app/
│   ├── AccessibilityTestUIKit.app            # .app bundle — iOS Simulator
│   └── AccessibilityTestUIKit-unsigned.ipa   # unsigned IPA — real-device upload
├── android-app/
│   └── accessibility-test-androidxml.apk
│
├── accessibility-uikit-ios-realdevice/       # LambdaTest & Perfecto real device
├── accessibility-uikit-ios-emulator/         # local iOS Simulator baseline
└── accessibility-androidx-android-emulator/ # local Android Emulator baseline
```

---

## Local iOS Simulator

**Prerequisites:** Xcode, Appium running on `localhost:4723`

```bash
cd accessibility-uikit-ios-emulator
cp .env.example .env      # update DEVICE_NAME / DEVICE_UDID / PLATFORM_VERSION
npm install
npm test
```

Screenshots → `accessibility-uikit-ios-emulator/screenshots/`

---

## Local Android Emulator

**Prerequisites:** Android SDK, AVD running, Appium running on `localhost:4723`

```bash
cd accessibility-androidx-android-emulator
cp .env.example .env      # update AVD_NAME / PLATFORM_VERSION if needed
npm install
npm test
```

`npm test` uses `adb shell settings put system font_scale` to set 1.0 (normal) and 2.0
(maximum), runs the matching spec at each scale, then restores the font scale to 1.0.

Screenshots → `accessibility-androidx-android-emulator/screenshots/`

---

## LambdaTest real device

### Step 1 — Upload the IPA

Upload `ios-app/AccessibilityTestUIKit-unsigned.ipa` to LambdaTest App Center or via the
upload API, then copy the `lt://…` URL returned.

### Step 2 — Configure credentials

```bash
cd accessibility-uikit-ios-realdevice
cp .env.example .env
```

Edit `.env`:

```ini
LT_USERNAME=<your username>
LT_ACCESS_KEY=<your access key>
LT_APP_URL=lt://APP_XXXXXXXXXXXXXX

LT_DEVICE_NAME=iPhone 14
LT_PLATFORM_VERSION=18
```

### Step 3 — Install & run

```bash
npm install
npm run test:lambdatest
```

---

## Perfecto real device

### Step 1 — Upload the IPA

Upload `ios-app/AccessibilityTestUIKit-unsigned.ipa` to your Perfecto repository.
The default path expected is `PUBLIC:AccessibilityTestUIKit-unsigned.ipa`.

### Step 2 — Configure credentials

Edit the same `.env` file (or set the variables in your environment):

```ini
PERFECTO_HOST=<your cloud name>          # e.g. "mycompany" for mycompany.perfectomobile.com
PERFECTO_TOKEN=<your security token>
PERFECTO_APP=PUBLIC:AccessibilityTestUIKit-unsigned.ipa

PERFECTO_DEVICE_NAME=iPhone 14
PERFECTO_PLATFORM_VERSION=18
```

### Step 3 — Run

```bash
npm run test:perfecto
```

---

## What the tests verify

Each scenario:
1. Terminates the running app with `mobile: terminateApp`
2. Relaunches it with a `-UIPreferredContentSizeCategoryName` launch argument
3. Waits 2.5 s for the UI to settle, then captures a screenshot

| Scenario | Launch argument value | Category |
|----------|-----------------------|----------|
| Normal font | `UICTContentSizeCategoryL` | Dynamic Type — Large (default) |
| Large font  | `UICTContentSizeCategoryAccessibilityXXXL` | Accessibility XXX Large |

---

## Appium commands under test (iOS)

```js
// terminate
await browser.execute('mobile: terminateApp', {
  bundleId: 'com.applitools.AccessibilityTestUIKit',
});

// relaunch with font-size category
await browser.execute('mobile: launchApp', {
  bundleId: 'com.applitools.AccessibilityTestUIKit',
  arguments: ['-UIPreferredContentSizeCategoryName', '<category>'],
});
```

## Test environment

| Attribute | Value |
|-----------|-------|
| iOS Appium driver | XCUITest |
| Android Appium driver | UiAutomator2 |
| Framework | WebdriverIO 9 + Mocha |
| iOS Bundle ID | `com.applitools.AccessibilityTestUIKit` |
| Android package | `com.applitools.accessibilitytest` |
| LambdaTest hub | `mobile-hub.lambdatest.com:443` |

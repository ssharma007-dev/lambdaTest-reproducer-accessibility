import 'dotenv/config';

// ---- LambdaTest credentials ----
const LT_USERNAME   = process.env.LT_USERNAME   ?? 'YOUR_LT_USERNAME';
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY ?? 'YOUR_LT_ACCESS_KEY';
const LT_APP_URL    = process.env.LT_APP_URL    ?? 'lt://APP_PASTE_YOUR_APP_URL_HERE';

// ---- Device config (model name + iOS version — NOT a UDID) ----
const DEVICE_NAME      = process.env.LT_DEVICE_NAME      ?? process.env.DEVICE_NAME      ?? 'iPhone 14';
const PLATFORM_VERSION = process.env.LT_PLATFORM_VERSION ?? process.env.PLATFORM_VERSION ?? '18';

// ---- App config (fixed for this test suite) ----
const BUNDLE_ID = process.env.BUNDLE_ID ?? 'com.applitools.AccessibilityTestUIKit';

export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.js'],
  maxInstances: 1,

  user: LT_USERNAME,
  key:  LT_ACCESS_KEY,

  capabilities: [{
    platformName:              'iOS',
    'appium:deviceName':       DEVICE_NAME,
    'appium:platformVersion':  PLATFORM_VERSION,
    'appium:automationName':   'XCUITest',
    'appium:app':              LT_APP_URL,
    'appium:bundleId':         BUNDLE_ID,
    'appium:noReset':          false,
    'appium:newCommandTimeout': 300,
    'lt:options': {
      build:        'Accessibility Font-Size Tests',
      name:         'iOS Real Device — Accessibility',
      isRealMobile: 'true',
      devicelog:    'true',
      visual:       'true',
      network:      'true',
      w3c:          'true',
    },
  }],

  logLevel: 'info',
  hostname: 'mobile-hub.lambdatest.com',
  port: 443,
  protocol: 'https',
  path: '/wd/hub',

  framework: 'mocha',
  mochaOpts: { timeout: 300000 },
  reporters: ['spec'],

  waitforTimeout: 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
};

import 'dotenv/config';

// ---- Perfecto credentials ----
const PERFECTO_HOST  = process.env.PERFECTO_HOST  ?? 'YOUR_CLOUD_NAME';
const PERFECTO_TOKEN = process.env.PERFECTO_TOKEN ?? 'YOUR_PERFECTO_SECURITY_TOKEN';

// ---- Device config (model name or UDID for Perfecto) ----
const DEVICE_NAME      = process.env.PERFECTO_DEVICE_NAME      ?? process.env.DEVICE_NAME      ?? 'iPhone 14';
const PLATFORM_VERSION = process.env.PERFECTO_PLATFORM_VERSION ?? process.env.PLATFORM_VERSION ?? '18';

// ---- App config ----
const PERFECTO_APP = process.env.PERFECTO_APP ?? 'PUBLIC:AccessibilityTestUIKit-unsigned.ipa';
const BUNDLE_ID    = process.env.BUNDLE_ID    ?? 'com.applitools.AccessibilityTestUIKit';

export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.js'],
  maxInstances: 1,

  capabilities: [{
    platformName:               'iOS',
    'appium:automationName':    'XCUITest',
    'appium:deviceName':        DEVICE_NAME,
    'appium:platformVersion':   PLATFORM_VERSION,
    'appium:app':               PERFECTO_APP,
    'appium:bundleId':          BUNDLE_ID,
    'appium:newCommandTimeout': 300,
    'perfecto:options': {
      securityToken: PERFECTO_TOKEN,
      scriptName:    'Accessibility Font-Size Tests',
    },
  }],

  logLevel: 'info',
  hostname: `${PERFECTO_HOST}.perfectomobile.com`,
  port:     443,
  protocol: 'https',
  path:     '/nexperience/perfectomobile/wd/hub',

  framework: 'mocha',
  mochaOpts: { timeout: 300000 },
  reporters: ['spec'],

  waitforTimeout: 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
};

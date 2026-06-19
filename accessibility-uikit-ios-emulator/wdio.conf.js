import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---- Device config (update for your simulator) ----
const DEVICE_NAME      = process.env.DEVICE_NAME      ?? 'iPhone 16 - Test';
const DEVICE_UDID      = process.env.DEVICE_UDID      ?? '258C9CC4-4C21-44CB-903B-AEA4C056B484';
const PLATFORM_VERSION = process.env.PLATFORM_VERSION ?? '26.5';

// ---- App config (fixed for this test suite) ----
const APP_PATH  = path.resolve(__dirname, process.env.APP_PATH ?? '../../ios-app/AccessibilityTestUIKit.app');
const BUNDLE_ID = process.env.BUNDLE_ID ?? 'com.applitools.AccessibilityTestUIKit';

export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.js'],
  maxInstances: 1,

  capabilities: [{
    platformName:              'iOS',
    'appium:automationName':   'XCUITest',
    'appium:deviceName':       DEVICE_NAME,
    'appium:udid':             DEVICE_UDID,
    'appium:platformVersion':  PLATFORM_VERSION,
    'appium:app':              APP_PATH,
    'appium:bundleId':         BUNDLE_ID,
    'appium:noReset':          false,
    'appium:newCommandTimeout': 300,
  }],

  logLevel: 'info',
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',

  framework: 'mocha',
  mochaOpts: { timeout: 180000 },
  reporters: ['spec'],

  waitforTimeout: 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
};

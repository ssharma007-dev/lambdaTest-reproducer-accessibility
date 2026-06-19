import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---- Device config (update for your emulator) ----
const AVD_NAME         = process.env.AVD_NAME ?? 'Pixel_9';
const PLATFORM_VERSION = process.env.PLATFORM_VERSION ?? '15.0';

// ---- App config (fixed for this test suite) ----
const APP_PATH     = path.resolve(__dirname, process.env.APP_PATH ?? '../../android-app/accessibility-test-androidxml.apk');
const APP_PACKAGE  = process.env.APP_PACKAGE  ?? 'com.applitools.accessibilitytest';
const APP_ACTIVITY = process.env.APP_ACTIVITY ?? 'com.applitools.accessibilitytest.MainActivity';

export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.js'],
  maxInstances: 1,

  capabilities: [{
    platformName:              'Android',
    'appium:automationName':   'UiAutomator2',
    'appium:deviceName':       AVD_NAME,
    'appium:avd':              AVD_NAME,
    'appium:platformVersion':  PLATFORM_VERSION,
    'appium:app':              APP_PATH,
    'appium:appPackage':       APP_PACKAGE,
    'appium:appActivity':      APP_ACTIVITY,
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

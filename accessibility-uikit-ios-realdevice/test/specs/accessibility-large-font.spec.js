import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BUNDLE_ID       = process.env.BUNDLE_ID ?? 'com.applitools.AccessibilityTestUIKit';
const SCREENSHOTS_DIR = path.join(__dirname, '../../screenshots');

before(() => {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
});

describe('Accessibility — Large Font Size (iOS Real Device — Perfecto)', () => {
  it('captures screenshot at Accessibility XXX Large Dynamic Type', async () => {
    await browser.execute('mobile: terminateApp', { bundleId: BUNDLE_ID });
    await browser.execute('mobile: launchApp', {
      bundleId: BUNDLE_ID,
      arguments: ['-UIPreferredContentSizeCategoryName', 'UICTContentSizeCategoryAccessibilityXXXL'],
    });
    await browser.pause(2500);
    await browser.saveScreenshot(path.join(SCREENSHOTS_DIR, 'large-font.png'));
  });
});

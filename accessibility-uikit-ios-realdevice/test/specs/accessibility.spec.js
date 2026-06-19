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

async function launchWithFontSize(fontSizeCategory) {
  await browser.execute('mobile: terminateApp', { bundleId: BUNDLE_ID });
  await browser.execute('mobile: launchApp', {
    bundleId: BUNDLE_ID,
    arguments: ['-UIPreferredContentSizeCategoryName', fontSizeCategory],
  });
  await browser.pause(2500);
}

describe('Accessibility — Font Size (iOS Real Device)', () => {
  it('normal font size — Dynamic Type Large', async () => {
    await launchWithFontSize('UICTContentSizeCategoryL');
    await browser.saveScreenshot(path.join(SCREENSHOTS_DIR, 'normal-font.png'));
  });

  it('large font size — Accessibility XXX Large Dynamic Type', async () => {
    await launchWithFontSize('UICTContentSizeCategoryAccessibilityXXXL');
    await browser.saveScreenshot(path.join(SCREENSHOTS_DIR, 'large-font.png'));
  });
});

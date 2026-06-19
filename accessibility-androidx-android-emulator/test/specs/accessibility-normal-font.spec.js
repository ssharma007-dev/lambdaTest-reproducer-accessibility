import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SCREENSHOTS_DIR = path.join(__dirname, '../../screenshots');

before(() => {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
});

describe('Accessibility — Normal Font Size (Android Emulator)', () => {
  it('captures screenshot at font scale 1.0 (default)', async () => {
    await browser.pause(2000);
    await browser.saveScreenshot(path.join(SCREENSHOTS_DIR, 'normal-font.png'));
  });
});

import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SCREENSHOTS_DIR = path.join(__dirname, '../../screenshots');

before(() => {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
});

describe('Accessibility — Large Font Size (Android Emulator)', () => {
  it('captures screenshot at font scale 2.0 (maximum)', async () => {
    await browser.pause(2000);
    await browser.saveScreenshot(path.join(SCREENSHOTS_DIR, 'large-font.png'));
  });
});

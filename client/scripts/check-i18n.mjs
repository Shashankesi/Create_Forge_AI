import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.resolve(__dirname, '../src/i18n/locales');
const langs = ['en', 'hi', 'hinglish'];
const files = ['common.json', 'dashboard.json', 'auth.json', 'tools.json', 'settings.json'];

let hasErrors = false;
let totalKeys = 0;

for (const file of files) {
  const enData = JSON.parse(fs.readFileSync(path.join(localesDir, 'en', file), 'utf8'));
  const enKeys = Object.keys(enData);
  totalKeys += enKeys.length;

  for (const lang of langs) {
    const langPath = path.join(localesDir, lang, file);
    if (!fs.existsSync(langPath)) {
      console.error(`❌ Missing file: ${lang}/${file}`);
      hasErrors = true;
      continue;
    }
    const langData = JSON.parse(fs.readFileSync(langPath, 'utf8'));
    const missing = enKeys.filter((k) => !Object.prototype.hasOwnProperty.call(langData, k));
    const empty = enKeys.filter(
      (k) => Object.prototype.hasOwnProperty.call(langData, k) && String(langData[k]).trim() === ''
    );

    if (missing.length > 0) {
      console.error(`❌ ${lang}/${file} missing keys (${missing.length}): ${missing.join(', ')}`);
      hasErrors = true;
    }
    if (empty.length > 0) {
      console.error(`❌ ${lang}/${file} empty values (${empty.length}): ${empty.join(', ')}`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  process.exit(1);
} else {
  console.log(`✅ All 3 locales (en, hi, hinglish) complete! ${totalKeys} keys verified across ${files.length} namespaces.`);
}

import { en as legacyEn } from './en';
import { hi as legacyHi } from './hi';

import enCommon from './locales/en/common.json';
import enDashboard from './locales/en/dashboard.json';
import enAuth from './locales/en/auth.json';
import enTools from './locales/en/tools.json';
import enSettings from './locales/en/settings.json';

import hiCommon from './locales/hi/common.json';
import hiDashboard from './locales/hi/dashboard.json';
import hiAuth from './locales/hi/auth.json';
import hiTools from './locales/hi/tools.json';
import hiSettings from './locales/hi/settings.json';

import hgCommon from './locales/hinglish/common.json';
import hgDashboard from './locales/hinglish/dashboard.json';
import hgAuth from './locales/hinglish/auth.json';
import hgTools from './locales/hinglish/tools.json';
import hgSettings from './locales/hinglish/settings.json';

export const SUPPORTED_LANGUAGES = [
  { id: 'en', shortLabel: 'EN', label: 'English', nativeLabel: 'English', htmlLang: 'en' },
  { id: 'hi', shortLabel: 'हिन्दी', label: 'Hindi', nativeLabel: 'हिन्दी', htmlLang: 'hi' },
  { id: 'hinglish', shortLabel: 'Hinglish', label: 'Hinglish', nativeLabel: 'Hinglish', htmlLang: 'en-IN' },
];

export const isValidLanguage = (lang) =>
  lang === 'en' || lang === 'hi' || lang === 'hinglish';

export const translations = {
  en: {
    ...legacyEn,
    ...enCommon,
    ...enDashboard,
    ...enAuth,
    ...enTools,
    ...enSettings,
  },
  hi: {
    ...legacyHi,
    ...hiCommon,
    ...hiDashboard,
    ...hiAuth,
    ...hiTools,
    ...hiSettings,
  },
  hinglish: {
    ...legacyEn,
    ...hgCommon,
    ...hgDashboard,
    ...hgAuth,
    ...hgTools,
    ...hgSettings,
  },
};

export const getTranslation = (lang, key, fallback = '') => {
  const dict = translations[lang] || translations.en;
  if (Object.prototype.hasOwnProperty.call(dict, key) && dict[key] !== '') {
    return dict[key];
  }
  if (Object.prototype.hasOwnProperty.call(translations.en, key) && translations.en[key] !== '') {
    return translations.en[key];
  }
  return fallback || key;
};

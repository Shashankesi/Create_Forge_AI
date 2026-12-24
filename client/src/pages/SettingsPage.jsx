import React from 'react';
import { Sun, Moon, Laptop, Globe, Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const SettingsPage = () => {
  const {
    language,
    setLanguage,
    outputLanguage,
    outputLanguageOverride,
    setOutputLanguage,
    t,
  } = useLanguage();
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'light', label: t('themeLight'), icon: Sun },
    { id: 'dark', label: t('themeDark'), icon: Moon },
    { id: 'system', label: t('themeSystem'), icon: Laptop },
  ];

  const languages = [
    {
      id: 'en',
      label: t('langEnglish'),
      sub: t('langEnglishSub'),
      badge: 'EN',
      gradient: 'from-[#6955E8] to-[#27205C]',
    },
    {
      id: 'hi',
      label: t('langHindi'),
      sub: t('langHindiSub'),
      badge: 'हि',
      gradient: 'from-[#8B5CF6] to-[#6955E8]',
    },
    {
      id: 'hinglish',
      label: t('langHinglish'),
      sub: t('langHinglishSub'),
      badge: 'EN+हि',
      gradient: 'from-[#6955E8] via-[#8B5CF6] to-[#06B6D4]',
    },
  ];

  return (
    <div className="max-w-3xl space-y-6 pb-12">
      {/* Header */}
      <div className="pb-4 border-b border-[#6955E8]/15 dark:border-[#C4B5FD]/15 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6955E8] to-[#27205C] text-white flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(105,85,232,0.55)] shrink-0">
          <Globe className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#11152B] dark:text-white font-display">
            {t('settingsTitle')}
          </h2>
          <p className="text-xs text-[#433D6B] dark:text-[#C7C4E2] mt-0.5">
            {t('settingsSubtitle')}
          </p>
        </div>
      </div>

      {/* Appearance Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6 space-y-4"
      >
        <div className="border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/12 pb-3">
          <h3 className="text-sm font-bold text-[#11152B] dark:text-white font-display">
            {t('appearanceSection')}
          </h3>
          <p className="text-xs text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
            {t('appearanceDesc')}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {themes.map((item) => {
            const Icon = item.icon;
            const isSelected = theme === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTheme(item.id)}
                className={`p-4 rounded-2xl border text-center space-y-2 transition-all ${
                  isSelected
                    ? 'border-[#6955E8] bg-gradient-to-br from-[#6955E8]/12 to-[#DCE5FF]/40 dark:from-[#6955E8]/30 dark:to-[#27205C]/60 shadow-sm'
                    : 'border-[#6955E8]/15 dark:border-[#C4B5FD]/15 bg-white/70 dark:bg-[#11152B]/60 hover:border-[#6955E8]/35'
                }`}
              >
                <Icon
                  className={`w-5 h-5 mx-auto ${
                    isSelected
                      ? 'text-[#6955E8] dark:text-[#67E8F9]'
                      : 'text-[#76709C] dark:text-[#8B8FB8]'
                  }`}
                />
                <div className="text-xs font-semibold text-[#11152B] dark:text-white">
                  {item.label}
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Interface Language Section (3 modes) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06 }}
        className="glass-panel rounded-3xl p-6 space-y-4"
      >
        <div className="border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/12 pb-3">
          <h3 className="text-sm font-bold text-[#11152B] dark:text-white font-display">
            {t('languageSection')}
          </h3>
          <p className="text-xs text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
            {t('languageDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {languages.map((lang) => {
            const isSelected = language === lang.id;
            return (
              <button
                key={lang.id}
                onClick={() => setLanguage(lang.id)}
                className={`relative p-4 rounded-2xl border text-left space-y-2.5 transition-all hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-[#6955E8] bg-gradient-to-br from-[#6955E8]/14 to-[#DCE5FF]/40 dark:from-[#6955E8]/32 dark:to-[#27205C]/65 shadow-[0_10px_28px_-10px_rgba(105,85,232,0.45)]'
                    : 'border-[#6955E8]/15 dark:border-[#C4B5FD]/15 bg-white/70 dark:bg-[#11152B]/60 hover:border-[#6955E8]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-bold text-white bg-gradient-to-r ${lang.gradient}`}
                  >
                    {lang.badge}
                  </span>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-[#6955E8] text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <div>
                  <div
                    style={
                      lang.id === 'hi'
                        ? { fontFamily: "'Noto Sans Devanagari', sans-serif" }
                        : undefined
                    }
                    className="text-sm font-bold text-[#11152B] dark:text-white"
                  >
                    {lang.label}
                  </div>
                  <div className="text-[11px] text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
                    {lang.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Independent AI Output Language Section */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="glass-panel rounded-3xl p-6 space-y-4"
      >
        <div className="border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/12 pb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#11152B] dark:text-white font-display flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#6955E8] dark:text-[#67E8F9]" />
              <span>{t('aiLanguageSection')}</span>
            </h3>
            <p className="text-xs text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
              {t('aiLanguageDesc')}
            </p>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F1FF] dark:bg-[#27205C] text-[#6955E8] dark:text-[#67E8F9] border border-[#6955E8]/18 dark:border-[#67E8F9]/25 shrink-0">
            {outputLanguage === 'hi' ? 'हिन्दी' : outputLanguage === 'hinglish' ? 'Hinglish' : 'English'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'sync', label: t('syncWithUi') },
            { id: 'en', label: 'English' },
            { id: 'hi', label: 'हिन्दी' },
            { id: 'hinglish', label: 'Hinglish' },
          ].map((opt) => {
            const active =
              opt.id === 'sync'
                ? !outputLanguageOverride
                : outputLanguageOverride === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setOutputLanguage(opt.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white border-transparent shadow-sm'
                    : 'bg-white/75 dark:bg-[#11152B]/65 text-[#433D6B] dark:text-[#C7C4E2] border-[#6955E8]/18 dark:border-[#C4B5FD]/20 hover:border-[#6955E8]/45'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

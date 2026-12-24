import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../../i18n';

/**
 * Animated 3D Pill LanguageSwitcher
 * Options: EN | हिन्दी | Hinglish
 * Supports 'light' (auto light/dark surfaces), 'dark' (footer), and 'compact' modes.
 */
export const LanguageSwitcher = ({
  variant = 'auto',
  size = 'sm',
  className = '',
  idPrefix,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const autoId = useId();
  const pillGroupId = `cfLangPill_${idPrefix || autoId}`;

  const isDarkSurface = variant === 'dark';

  const containerCls = isDarkSurface
    ? 'bg-white/10 border-white/15'
    : 'bg-[#F4F1FF]/90 dark:bg-[#1C2244]/85 border-[#6955E8]/18 dark:border-[#C4B5FD]/22';

  const padCls = size === 'xs' ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1 text-[11px]';

  return (
    <div
      role="radiogroup"
      aria-label={t('toggleLanguage')}
      className={`inline-flex items-center p-0.5 rounded-full border backdrop-blur-md select-none shadow-xs ${containerCls} ${className}`}
      style={{ perspective: 600 }}
    >
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = language === lang.id;
        return (
          <button
            key={lang.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => setLanguage(lang.id)}
            style={
              lang.id === 'hi'
                ? { fontFamily: "'Noto Sans Devanagari', sans-serif" }
                : undefined
            }
            className={`relative ${padCls} rounded-full font-semibold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6955E8] ${
              isActive
                ? 'text-white'
                : isDarkSurface
                ? 'text-[#DCE5FF]/85 hover:text-white'
                : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={pillGroupId}
                initial={{ rotateY: -60 }}
                animate={{ rotateY: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className={`absolute inset-0 rounded-full -z-0 shadow-[0_6px_18px_-6px_rgba(105,85,232,0.75)] ${
                  lang.id === 'hinglish'
                    ? 'bg-gradient-to-r from-[#6955E8] via-[#8B5CF6] to-[#06B6D4]'
                    : 'bg-gradient-to-r from-[#6955E8] to-[#27205C]'
                }`}
              />
            )}
            <span className="relative z-10">{lang.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
};

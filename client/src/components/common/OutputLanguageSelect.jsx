import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Compact selector for AI-generated content language, independent of UI language.
 */
export const OutputLanguageSelect = ({ value, onChange, className = '' }) => {
  const { outputLanguage, t } = useLanguage();
  const current = value || outputLanguage;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="flex items-center gap-1.5 text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
        <Globe className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#67E8F9]" />
        <span>{t('outputLanguageLabel')}</span>
      </label>
      <select
        value={current}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-xs font-medium px-3 py-2 rounded-xl bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 text-[#11152B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी (Devanagari)</option>
        <option value="hinglish">Hinglish (Roman Hindi-English)</option>
      </select>
    </div>
  );
};

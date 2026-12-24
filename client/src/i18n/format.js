/**
 * Language-aware formatting helpers for CreateForge AI.
 * Supports English (en), Hindi (hi), and Hinglish (en-IN).
 */

export const getLocaleTag = (lang) => {
  if (lang === 'hi') return 'hi-IN';
  if (lang === 'hinglish') return 'en-IN';
  return 'en-US';
};

export const getHtmlLang = (lang) => {
  if (lang === 'hi') return 'hi';
  if (lang === 'hinglish') return 'en-IN';
  return 'en';
};

export const formatDate = (value, lang = 'en', options = {}) => {
  if (!value) return '';
  try {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString(getLocaleTag(lang), {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...options,
    });
  } catch {
    return '';
  }
};

export const formatFullDate = (value, lang = 'en') =>
  formatDate(value, lang, {
    weekday: 'long',
    year: undefined,
    month: 'long',
    day: 'numeric',
  });

export const formatNumber = (value, lang = 'en') => {
  const num = Number(value);
  if (Number.isNaN(num)) return String(value ?? 0);
  try {
    return num.toLocaleString(getLocaleTag(lang));
  } catch {
    return String(num);
  }
};

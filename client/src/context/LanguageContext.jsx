import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { getTranslation, isValidLanguage } from '../i18n';
import { getHtmlLang } from '../i18n/format';
import { LanguageTransitionOverlay } from '../components/common/LanguageTransitionOverlay';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('createforge_lang');
      return isValidLanguage(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  // Separate AI output language preference (null = automatically mirrors UI language)
  const [outputLanguageOverride, setOutputLanguageOverride] = useState(() => {
    try {
      const saved = localStorage.getItem('createforge_output_lang');
      return isValidLanguage(saved) ? saved : null;
    } catch {
      return null;
    }
  });

  const [transition, setTransition] = useState(null);
  const swapTimerRef = useRef(null);
  const clearTimerRef = useRef(null);

  const outputLanguage = outputLanguageOverride || language;

  useEffect(() => {
    document.documentElement.lang = getHtmlLang(language);
  }, [language]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    };
  }, []);

  const setLanguage = useCallback(
    (nextLang) => {
      const valid = isValidLanguage(nextLang) ? nextLang : 'en';
      if (valid === language) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);

      if (prefersReduced) {
        setLanguageState(valid);
        try {
          localStorage.setItem('createforge_lang', valid);
        } catch {
          // ignore
        }
        return;
      }

      const id = Date.now();
      const isHinglish = valid === 'hinglish';
      setTransition({ id, from: language, to: valid });

      // Synchronize actual language state mid-animation
      swapTimerRef.current = setTimeout(() => {
        setLanguageState(valid);
        try {
          localStorage.setItem('createforge_lang', valid);
        } catch {
          // ignore
        }
      }, isHinglish ? 520 : 180);

      // Clear overlay cleanly
      clearTimerRef.current = setTimeout(() => {
        setTransition(null);
      }, isHinglish ? 1280 : 520);
    },
    [language]
  );

  const setOutputLanguage = useCallback((lang) => {
    if (!lang || lang === 'sync') {
      setOutputLanguageOverride(null);
      try {
        localStorage.removeItem('createforge_output_lang');
      } catch {
        // ignore
      }
      return;
    }
    const valid = isValidLanguage(lang) ? lang : 'en';
    setOutputLanguageOverride(valid);
    try {
      localStorage.setItem('createforge_output_lang', valid);
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (key, fallback) => getTranslation(language, key, fallback),
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        outputLanguage,
        outputLanguageOverride,
        setOutputLanguage,
        isTransitioning: Boolean(transition),
        t,
      }}
    >
      {children}
      <LanguageTransitionOverlay transition={transition} />
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

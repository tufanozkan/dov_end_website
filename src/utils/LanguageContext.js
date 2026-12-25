import React, { createContext, useEffect, useCallback, useMemo, useSyncExternalStore, useContext } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();

const STORAGE_KEY = 'dov_language';
const DEFAULT_LANGUAGE = 'tr';
const listeners = new Set();

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'tr' || saved === 'en' ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function getServerSnapshot() {
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang) => {
    if (lang !== 'tr' && lang !== 'en') return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage unavailable (private mode etc.)
    }
    listeners.forEach((listener) => listener());
  }, []);

  const t = useCallback(
    (path) => {
      const keys = path.split('.');
      let result = translations[language];

      for (const key of keys) {
        if (result && result[key] !== undefined) {
          result = result[key];
        } else {
          return path;
        }
      }
      return result;
    },
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

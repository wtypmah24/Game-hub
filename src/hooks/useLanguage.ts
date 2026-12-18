import { useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import type { Language } from '../types/game';

const STORAGE_KEY = 'gamehub_language';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'uk') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].meta.pageTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  const setLanguage = (nextLang: Language) => {
    setLanguageState(nextLang);
  };

  return {
    language,
    setLanguage,
    t: translations[language],
  };
}

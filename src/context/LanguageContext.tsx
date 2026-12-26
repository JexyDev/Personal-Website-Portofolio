import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'id' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'jerporto-lang';
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'id';
  }

  const queryLang = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
  if (queryLang === 'en' || queryLang === 'id') {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes.
  }

  return navigator.language.toLowerCase().startsWith('id') ? 'id' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted browsing modes.
    }
  };

  const toggleLang = () => setLang(lang === 'id' ? 'en' : 'id');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider.');
  }
  return ctx;
}

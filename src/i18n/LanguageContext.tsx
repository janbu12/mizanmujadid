"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import { ReactNode } from 'react';
import { dictionaries, Dictionary, Locale } from './dictionaries';

const STORAGE_KEY = 'mizan-locale';
const CHANGE_EVENT = 'mizan-locale-change';

// Locale disimpan di localStorage (state eksternal) sehingga dibaca
// lewat useSyncExternalStore -- memenuhi aturan react-hooks/set-state-in-effect.
function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  return window.localStorage.getItem(STORAGE_KEY) === 'id' ? 'id' : 'en';
}

function getLocaleServerSnapshot(): Locale {
  return 'en';
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: dictionaries.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocaleSnapshot, getLocaleServerSnapshot);

  // Sinkronkan atribut lang dokumen
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: dictionaries[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  return useContext(LanguageContext);
}

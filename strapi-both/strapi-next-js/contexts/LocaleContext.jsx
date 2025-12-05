"use client"

import { createContext, useContext } from 'react';

const LocaleContext = createContext();

export function LocaleProvider({ children, locale, translations }) {
  return (
    <LocaleContext.Provider value={{ locale, translations }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return context.locale;
}

export function useTranslations(namespace) {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useTranslations must be used within LocaleProvider');
  }
  
  const { translations } = context;
  const t = (key) => {
    const keys = key.split('.');
    let value = translations;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };
  
  if (namespace) {
    return (key) => {
      const fullKey = `${namespace}.${key}`;
      return t(fullKey);
    };
  }
  
  return t;
}


import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { LanguageCode } from '../i18n/config';
import { LANGUAGES } from '../i18n/config';
import { LanguageContext } from './LanguageContext';
import type { LanguageContextType } from './LanguageContext';

interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: LanguageCode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
  defaultLanguage = 'en',
}) => {
  const { i18n } = useTranslation();
  
  // Always start with the default language on hard reload
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(defaultLanguage);

  // Update i18n when language changes (persists during route navigation only)
  const setLanguage = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
    i18n.changeLanguage(lang);
  };

  // Set initial language on mount
  useEffect(() => {
    i18n.changeLanguage(currentLanguage);
  }, [currentLanguage, i18n]);

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    availableLanguages: LANGUAGES,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};


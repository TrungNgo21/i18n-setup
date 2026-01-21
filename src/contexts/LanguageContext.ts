import { createContext } from 'react';
import type { LanguageCode } from '../i18n/config';
import { LANGUAGES } from '../i18n/config';

export interface LanguageContextType {
  currentLanguage: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  availableLanguages: typeof LANGUAGES;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);


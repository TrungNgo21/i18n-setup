import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import all translation files
import commonEN from "../locales/en/common.json";
import dashboardEN from "../locales/en/dashboard.json";
import authEN from "../locales/en/auth.json";

import commonES from "../locales/es/common.json";
import dashboardES from "../locales/es/dashboard.json";
import authES from "../locales/es/auth.json";

import commonFR from "../locales/fr/common.json";
import dashboardFR from "../locales/fr/dashboard.json";
import authFR from "../locales/fr/auth.json";

// Import types for type safety
import "./types";

// Define available languages and namespaces
export const LANGUAGES = {
  en: "English",
  es: "Español",
  fr: "Français",
} as const;

export type LanguageCode = keyof typeof LANGUAGES;

export const NAMESPACES = ["common", "dashboard", "auth"] as const;
export type Namespace = (typeof NAMESPACES)[number];

// Define default namespace
export const defaultNS = "common";

// Define resources
export const resources = {
  en: {
    common: commonEN,
    dashboard: dashboardEN,
    auth: authEN,
  },
  es: {
    common: commonES,
    dashboard: dashboardES,
    auth: authES,
  },
  fr: {
    common: commonFR,
    dashboard: dashboardFR,
    auth: authFR,
  },
} as const;

// Initialize i18next
i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en", // fallback language
    defaultNS, // default namespace
    ns: NAMESPACES, // available namespaces
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
    returnNull: false, // don't return null for missing keys
  });

export default i18n;

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import translationES from '@/locales/es/translation.json';
import translationEN from '@/locales/en/translation.json';
import translationFR from '@/locales/fr/translation.json';
import translationDE from '@/locales/de/translation.json';
import translationPT from '@/locales/pt/translation.json';

// Translation resources
const resources = {
  es: {
    translation: translationES
  },
  en: {
    translation: translationEN
  },
  fr: {
    translation: translationFR
  },
  de: {
    translation: translationDE
  },
  pt: {
    translation: translationPT
  }
};

// Language detection options
const detectionOptions = {
  // Order of language detection
  order: ['localStorage', 'navigator', 'htmlTag'],
  
  // Keys to lookup language from
  lookupLocalStorage: 'i18nextLng',
  
  // Cache user language
  caches: ['localStorage'],
  
  // Optional: exclude certain languages from being detected
  excludeCacheFor: ['cimode'],
};

i18n
  // Detect user language
  .use(LanguageDetector)
  // Pass the i18n instance to react-i18next
  .use(initReactI18next)
  // Initialize i18next
  .init({
    resources,
    fallbackLng: 'es', // Default language (Spanish)
    debug: false, // Set to true for development debugging
    
    // Language detection
    detection: detectionOptions,
    
    interpolation: {
      escapeValue: false, // React already safes from XSS
    },
    
    // Supported languages
    supportedLngs: ['es', 'en', 'fr', 'de', 'pt'],
    
    // React specific options
    react: {
      useSuspense: false, // Disable suspense for SSR compatibility
    }
  });

export default i18n;



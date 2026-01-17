// Supported languages
export type Language = 'es' | 'en' | 'fr' | 'de' | 'pt';

// Language display names
export const languageNames: Record<Language, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português'
};

// Language flags (emoji or icon identifiers)
export const languageFlags: Record<Language, string> = {
  es: '🇪🇸',
  en: '🇬🇧',
  fr: '🇫🇷',
  de: '🇩🇪',
  pt: '🇵🇹'
};

// Type for translation keys (can be extended for type-safe translations)
export type TranslationKey = string;



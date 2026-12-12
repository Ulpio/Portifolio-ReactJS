import { BASE_PATH } from '../data/site';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import ptBR from './locales/pt-BR.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      'pt-BR': { translation: ptBR },
    },
    fallbackLng: { pt: ['pt-BR'], 'pt-PT': ['pt-BR'], default: ['en'] },
    supportedLngs: ['en', 'pt-BR', 'pt', 'pt-PT'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'path', 'localStorage', 'navigator'],
      // First path segment after the base path, e.g. /<base>/pt/
      lookupFromPathIndex: BASE_PATH.split('/').filter(Boolean).length,
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'i18nextLng',
      caches: ['localStorage'],
    },
  });

export default i18n;

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import si from './si.json';

const savedLang =
  typeof window !== 'undefined' ? window.localStorage.getItem('serendib-lang') : null;

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    si: { translation: si },
  },
  lng: savedLang === 'si' ? 'si' : 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language;
  i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng;
    try {
      window.localStorage.setItem('serendib-lang', lng);
    } catch {
      // Ignore storage errors in private browsing
    }
  });
}

export default i18n;

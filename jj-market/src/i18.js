import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ruTranslations from '../locales/ru.json';
import kzTranslations from '../locales/kz.json';
import engTranslations from '../locales/eng.json';
import trTranslations from '../locales/tr.json';

i18n
   .use(initReactI18next)
   .init({
      resources: {
         ru: { translation: ruTranslations },
         kz: { translation: kzTranslations },
         eng: { translation: engTranslations },
         tr: { translation: trTranslations }
      },
      lng: 'ru',
      fallbackLng: 'ru',
      compatibilityJSON: 'v3',
      interpolation: {
         escapeValue: false
      }
});

export default i18n;

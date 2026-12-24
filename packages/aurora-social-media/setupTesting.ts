import '@testing-library/jest-dom/vitest';
import config from '@plone/registry';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import installNetworks from './config/networks';

// The translations are the default values the components give: no catalog is
// loaded, as the app loads the add-on's own messages.
i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  resources: { en: { translation: {} } },
  interpolation: { escapeValue: false },
  initAsync: false,
});

// The networks of the core, with their icons, as the app registers them.
installNetworks(config);

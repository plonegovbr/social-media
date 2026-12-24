/**
 * What the add-on's components need to render in a Storybook, as the app gives
 * it to them: the add-on's registrations in the registry, and the translations
 * of the defaults the components give. The Aurora app's Storybook imports this
 * module once, in its preview.
 */
import config from '@plone/registry';
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import install from '../index';

// The registry of a fresh app: the sections the add-on writes to.
config.set('blocks', { blocksConfig: {}, plateBlocksConfig: {} } as never);
config.set('widgets', { widget: {}, views: { widget: {} } } as never);
config.set('slots', {} as never);
config.set('utilities', {} as never);
install(config);

i18next.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  resources: { en: { translation: {} } },
  interpolation: { escapeValue: false },
  initAsync: false,
});

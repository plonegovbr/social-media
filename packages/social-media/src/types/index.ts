/**
 * The package's types, in two parts.
 *
 * `networks.ts`
 *     The networks this add-on links to, and a link as the `social_links`
 *     field stores it.
 *
 * `settings.ts`
 *     The site's social media settings as the backend serves them, and the
 *     `@plone/types` augmentation for `config.settings.socialNetworks`.
 *
 * This file re-exports both, so `from '@plonegovbr/social-media'` reaches
 * everything.
 * @module types
 */

export * from './networks';
export * from './settings';

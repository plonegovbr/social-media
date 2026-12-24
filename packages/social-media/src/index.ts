/**
 * The social media logic that both frontends share: the networks, the types
 * of a link and of the settings, the inheritance of the settings, the ordered
 * lists of links, and the schema of a link. No React, no UI.
 * @module @plonegovbr/social-media
 */
export * from './constants';
export * from './networks';
export * from './helpers/inherit';
export * from './helpers/orderedList';
export * from './schema/socialMediaSchema';
export * from './types';

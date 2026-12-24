/**
 * The add-on's types. The framework-free ones come from the shared core
 * package; the Volto ones are the network's icon and the blocks.
 *
 * `blocks.ts`
 *     What the Follow Us block stores, and the `@plone/types` augmentation
 *     that registers it.
 *
 * This file re-exports all of them, so `from '../types'` reaches everything.
 * @module types
 */
import type { SocialNetworkInfo as CoreSocialNetworkInfo } from '@plonegovbr/social-media';

export * from '@plonegovbr/social-media';
export * from './blocks';

/**
 * A network as Volto's registry describes it: the shared description and the
 * icon Volto shows for it.
 */
export interface SocialNetworkInfo extends CoreSocialNetworkInfo {
  /** The network's icon, as Volto's `Icon` takes it: an imported SVG. */
  icon: string;
}

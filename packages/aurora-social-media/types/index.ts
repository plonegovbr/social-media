/**
 * The add-on's types. The framework-free ones (networks, links, settings)
 * come from the shared core package; the Aurora ones are the network's icon,
 * the blocks, and the root data the settings add to the page.
 * @module types
 */
import type { BlockConfigBase } from '@plone/types';
import type {
  SocialLink,
  SocialMediaSettings,
  SocialNetworkInfo as CoreSocialNetworkInfo,
} from '@plonegovbr/social-media';

export type { SocialLink, SocialMediaSettings };

/**
 * A network as Aurora's registry describes it: the shared description and the
 * icon the add-on shows for it, the address of an SVG file.
 */
export interface SocialNetworkInfo extends CoreSocialNetworkInfo {
  /** The network's icon, the URL of an SVG file. */
  icon: string;
}

/** One network a Follow Us block shows, as its sidebar stores it. */
export interface AllowedNetwork {
  '@id'?: string;
  /** The network: the name of a `socialNetwork` utility. */
  id: string;
}

/** What a Follow Us block stores. The same fields as the Volto block. */
export interface FollowUsBlockData {
  '@type': 'followUsBlock';
  /** The headline above the icons. */
  title?: string;
  /** Whether the icons move on hover. Left out means they do. */
  animate?: boolean;
  /**
   * The networks shown, in this order, out of the site's links. Left out or
   * empty means every link.
   */
  allowedNetworks?: AllowedNetwork[];
  styles?: {
    /** The block's alignment, as Aurora's block styles store it. */
    'align:noprefix'?: string;
  };
}

declare module '@plone/types' {
  export interface BlocksConfigData {
    followUsBlock: BlockConfigBase;
  }
}

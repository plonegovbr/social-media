import { useMemo } from 'react';
import config from '@plone/registry';
import type { Content } from '@plone/types';
import { inheritedData, SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';
import { ownLinks, socialLinksOf, visibleLinks } from '../helpers/links';
import type { AllowedNetwork, SocialLink } from '../types';
import { useRootContent } from './useRootContent';

const EVERY_NETWORK: AllowedNetwork[] = [];

/**
 * The links of the project's configuration, for a site that keeps them there
 * rather than in its settings.
 */
function configuredLinks(): SocialLink[] {
  const { settings } = config;
  return (settings as { socialNetworks?: SocialLink[] }).socialNetworks ?? [];
}

/**
 * The social links to show.
 *
 * The page's own `social_links` when the page is given them, else the ones of
 * the closest site or subsite, or the project's configuration when there are
 * none. The Follow Us block passes its page, so a link saved there shows at
 * once.
 *
 * @param allowedNetworks The networks to keep, in the order to show them.
 *   Empty keeps every link, in its own order.
 * @param properties The page's content, when the block has it.
 * @returns The links.
 */
export function useNetworks(
  allowedNetworks: AllowedNetwork[] = EVERY_NETWORK,
  properties?: Content | null,
): SocialLink[] {
  const page = useRootContent();
  // The settings the block's own page inherits, else the ones of the page of
  // the route: both carry the same expansion.
  const inherited = (
    inheritedData<{ social_links?: SocialLink[] }>(
      properties,
      SETTINGS_BEHAVIOR,
    ) ?? inheritedData<{ social_links?: SocialLink[] }>(page, SETTINGS_BEHAVIOR)
  )?.social_links;
  const live = ownLinks(properties);
  const links = socialLinksOf(live, inherited, configuredLinks());
  return useMemo(
    () => visibleLinks(links, allowedNetworks),
    [links, allowedNetworks],
  );
}

/**
 * The networks, as Aurora's registry holds them.
 * @module helpers/networks
 */
import config from '@plone/registry';
import type { SocialNetworkInfo } from '../types';

/**
 * A network as the `socialNetwork` utility registered for its token describes
 * it, with its icon.
 *
 * @param id The network's token, as a link stores it.
 * @returns The network, or `undefined` for a network no utility is registered
 *   for: a link to it has no icon to draw.
 */
export function getNetwork(id: string): SocialNetworkInfo | undefined {
  const found = config.getUtility({ type: 'socialNetwork', name: id });
  return 'method' in found ? (found.method() as SocialNetworkInfo) : undefined;
}

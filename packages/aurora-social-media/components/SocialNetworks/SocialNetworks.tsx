import { linkHref } from '../../helpers/links';
import { networkTitle } from '@plonegovbr/social-media';
import type { SocialLink } from '../../types';
import { SocialNetwork } from '../SocialNetwork/SocialNetwork';

export interface SocialNetworksProps {
  /** The links, in order. A link without a target is left out. */
  networks: SocialLink[];
  /** Whether the icons move on hover. */
  animate?: boolean;
}

/** The social links as a list of icons, each one a link to its profile. */
export function SocialNetworks({ networks, animate }: SocialNetworksProps) {
  return (
    <ul className="social-networks m-0 flex list-none flex-wrap gap-4 p-0">
      {networks.map((network, index) => {
        const href = linkHref(network);
        if (!href) {
          return null;
        }
        const key = network['@id']
          ? `${network['@id']}-${network.id}`
          : `${network.id}-${index}`;
        return (
          <li className="item" key={key}>
            <SocialNetwork
              id={network.id}
              href={href}
              title={network.title || networkTitle(network.id)}
              animate={animate}
            />
          </li>
        );
      })}
    </ul>
  );
}

export default SocialNetworks;

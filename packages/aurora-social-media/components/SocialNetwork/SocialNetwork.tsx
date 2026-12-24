import { Link } from '@plone/quanta';
import { SocialNetworkIcon } from '../SocialNetworkIcon/SocialNetworkIcon';

export interface SocialNetworkProps {
  /** The network: the name of a `socialNetwork` utility. */
  id: string;
  /** Names the link and its icon. */
  title: string;
  /** Where the link goes. */
  href: string;
  /** Whether the icon moves on hover. */
  animate?: boolean;
}

/**
 * A link to a social network's profile, as its icon. The link opens in a new
 * tab and marks the profile as the site's own (`rel="me"`), as Volto's does.
 */
export function SocialNetwork({
  id,
  title,
  href,
  animate,
}: SocialNetworkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="me noopener noreferrer"
      className="social-network inline-flex rounded-md text-quanta-iron hover:text-quanta-sapphire"
      data-network={id}
    >
      <SocialNetworkIcon id={id} title={title} animate={animate} />
    </Link>
  );
}

export default SocialNetwork;

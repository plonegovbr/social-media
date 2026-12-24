import { useNetworks } from '../../hooks/useNetworks';
import { SocialNetworks } from '../SocialNetworks/SocialNetworks';

export interface FollowUsSlotProps {
  /** Whether the icons move on hover. Left out means they do. */
  animate?: boolean;
}

/**
 * The `followUs` slot of the layout: the site's social links as icons, for any
 * place of the theme that asks for them.
 */
export function FollowUs({ animate = true }: FollowUsSlotProps) {
  const networks = useNetworks();
  return <SocialNetworks networks={networks} animate={animate} />;
}

export default FollowUs;

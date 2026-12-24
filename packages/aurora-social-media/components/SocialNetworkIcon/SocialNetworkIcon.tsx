import type { CSSProperties } from 'react';
import { getNetwork } from '../../helpers/networks';

export interface SocialNetworkIconProps {
  /** The network: the name of a `socialNetwork` utility. */
  id: string;
  /**
   * Names the icon. Without one the icon is hidden from screen readers, as
   * the link it is in is named by its title.
   */
  title?: string;
  /** Whether the icon moves on hover. */
  animate?: boolean;
  /** The width and height of the icon, as CSS lengths. */
  size?: string;
  className?: string;
}

/**
 * The icon of a network. The network's SVG is drawn as a mask, so it takes the
 * text colour of the page, as Volto's monochrome icons do.
 */
export function SocialNetworkIcon({
  id,
  title,
  animate,
  size = '47px',
  className,
}: SocialNetworkIconProps) {
  const network = getNetwork(id);

  // A link to a network no utility is registered for, one a project has
  // removed, has no icon to draw.
  if (!network) {
    return null;
  }

  const style: CSSProperties = {
    width: size,
    height: size,
    maskImage: `url("${network.icon}")`,
    WebkitMaskImage: `url("${network.icon}")`,
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
  };

  return (
    <span
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      data-network={id}
      className={[
        'inline-block shrink-0 bg-current',
        animate ? 'transition-transform motion-safe:hover:-translate-y-1' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    />
  );
}

export default SocialNetworkIcon;

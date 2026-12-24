import type { CSSProperties } from 'react';
import type { Content } from '@plone/types';
import { useNetworks } from '../../../hooks/useNetworks';
import type { FollowUsBlockData } from '../../../types';
import { SocialNetworks } from '../../SocialNetworks/SocialNetworks';

export interface FollowUsViewProps {
  /** What the block stores. */
  data: FollowUsBlockData;
  /** The page's content, which may carry its own links. */
  properties?: Content | null;
  className?: string;
  style?: CSSProperties;
}

/**
 * The published Follow Us block: an optional headline and the site's social
 * links as icons, filtered and ordered as the block asks.
 */
export function FollowUsView({
  data,
  properties,
  className,
  style,
}: FollowUsViewProps) {
  const { title, allowedNetworks } = data;
  const animate = data.animate !== undefined ? data.animate : true;
  const networks = useNetworks(allowedNetworks, properties);
  const align = data.styles?.['align:noprefix'] ?? 'left';

  return (
    <section
      className={['block follow_us', className].filter(Boolean).join(' ')}
      style={style}
      data-align={align}
    >
      {title && (
        <h2 className="follow_us__title mb-3 text-lg font-medium">{title}</h2>
      )}
      <div className={`flex ${JUSTIFY[align] ?? JUSTIFY.left}`}>
        <SocialNetworks networks={networks} animate={animate} />
      </div>
    </section>
  );
}

/** The Tailwind class that places the icons, by the block's alignment. */
const JUSTIFY: Record<string, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
};

export default FollowUsView;

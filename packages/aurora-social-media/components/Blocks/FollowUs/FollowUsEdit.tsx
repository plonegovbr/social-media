import type { CSSProperties } from 'react';
import type { Content } from '@plone/types';
import { useNetworks } from '../../../hooks/useNetworks';
import type { FollowUsBlockData } from '../../../types';
import { FollowUsView } from './FollowUsView';

export interface FollowUsEditProps {
  /** What the block stores. */
  data: FollowUsBlockData;
  /** The page's content, which may carry its own links. */
  properties?: Content | null;
  className?: string;
  style?: CSSProperties;
}

/**
 * The Follow Us block in the editor: the published block, as it will show,
 * and a hint when there are no links to show yet. The block's settings are in
 * the sidebar, from the block's schema.
 */
export function FollowUsEdit(props: FollowUsEditProps) {
  const networks = useNetworks(props.data.allowedNetworks, props.properties);
  return (
    <div className="follow_us-edit">
      <FollowUsView {...props} />
      {networks.length === 0 && (
        <p className="follow_us-edit__empty mt-2 text-sm text-quanta-iron">
          Add the social links of the site, or choose the networks of this block
          in its settings.
        </p>
      )}
    </div>
  );
}

export default FollowUsEdit;

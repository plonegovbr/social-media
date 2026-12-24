/**
 * Social links, as a page shows them rather than as a form edits them: the
 * same icons the Follow Us block and the footer show.
 * @module components/Widgets/SocialLinksViewWidget
 */
import type { SocialLink } from '../../../types';
import { SocialNetworks } from '../../SocialNetworks/SocialNetworks';

export interface SocialLinksViewWidgetProps {
  /** The field's value. */
  value?: SocialLink[] | null;
  className?: string;
}

export function SocialLinksViewWidget({
  value,
  className,
}: SocialLinksViewWidgetProps) {
  if (!value?.length) {
    return null;
  }
  return (
    <div
      className={['social-links widget', className].filter(Boolean).join(' ')}
    >
      <SocialNetworks networks={value} />
    </div>
  );
}

export default SocialLinksViewWidget;

import { useNetworks } from '../../hooks/useNetworks';
import type { SocialLink } from '../../types';
import { SocialNetworks } from '../SocialNetworks/SocialNetworks';

export interface FooterLinksProps {
  /** A headline above the icons. */
  title?: string;
  /** Whether the icons move on hover. Left out means they do. */
  animate?: boolean;
  /** The links to show, instead of the site's. */
  networks?: SocialLink[];
}

/**
 * The site's social links for a footer: an optional headline and the icons,
 * each one a link to its profile.
 */
export function FooterLinks({
  title,
  animate = true,
  networks,
}: FooterLinksProps) {
  const siteLinks = useNetworks();
  const links = networks ?? siteLinks;
  return (
    <section className="footer_follow_us flex flex-col gap-3">
      {title && (
        <h2 className="footer_follow_us__title text-base font-medium">
          {title}
        </h2>
      )}
      <SocialNetworks networks={links} animate={animate} />
    </section>
  );
}

export default FooterLinks;

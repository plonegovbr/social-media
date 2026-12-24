import type { Content } from '@plone/types';
import {
  inheritedData,
  SETTINGS_BEHAVIOR,
  type SocialMediaSettings,
} from '@plonegovbr/social-media';
import { useRootContent } from './useRootContent';

export const DEFAULT_SOCIAL_MEDIA_SETTINGS: SocialMediaSettings = {
  share_social_data: true,
  facebook_app_id: '',
  facebook_username: '',
  x_username: '',
  social_links: [],
};

/**
 * The social media settings that a page inherits: the closest site's or
 * subsite's, as the page's `@components.inherit` holds them.
 *
 * @param content The content to read them for. The page's own content when
 *   left out.
 * @returns The settings, or the defaults when none were served.
 */
export function useSocialMedia(content?: Content | null): SocialMediaSettings {
  const page = useRootContent();
  return (
    inheritedData<SocialMediaSettings>(content ?? page, SETTINGS_BEHAVIOR) ??
    DEFAULT_SOCIAL_MEDIA_SETTINGS
  );
}

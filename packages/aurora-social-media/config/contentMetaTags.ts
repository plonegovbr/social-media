/**
 * The social media tags of a content page: the Aurora counterpart of Volto's
 * `ContentMetadataTags`, as a `contentMetaTags` utility. Plone Aurora's public
 * UI already writes the title, the canonical URL and the Open Graph tags of a
 * page; this utility adds the ones that come from the site's social settings.
 * @module config/contentMetaTags
 */
import type { MetaDescriptor } from 'react-router';
import type { ConfigType } from '@plone/registry';
import type { Content } from '@plone/types';
import {
  inheritedData,
  SETTINGS_BEHAVIOR,
  type SocialMediaSettings,
} from '@plonegovbr/social-media';

/**
 * The social media tags of a page, from the settings it inherits.
 *
 * @param content The page's content, with its inherited settings.
 * @returns The tags: none when the site does not share its social data, and
 *   only the ones whose setting is filled in otherwise.
 */
export function socialMetaTags(content: Content): MetaDescriptor[] {
  const settings = inheritedData<SocialMediaSettings>(
    content,
    SETTINGS_BEHAVIOR,
  );
  if (!settings?.share_social_data) {
    return [];
  }
  const tags: MetaDescriptor[] = [];
  if (settings.facebook_app_id) {
    tags.push({ property: 'fb:app_id', content: settings.facebook_app_id });
  }
  if (settings.facebook_username) {
    tags.push({
      property: 'og:article:publisher',
      content: settings.facebook_username,
    });
  }
  if (settings.x_username) {
    tags.push({ name: 'twitter:site', content: `@${settings.x_username}` });
  }
  return tags;
}

export default function install(config: ConfigType) {
  config.registerUtility({
    name: 'socialMediaMetaTags',
    type: 'contentMetaTags',
    method: ({ content }: { content: Content }) => socialMetaTags(content),
  });
  return config;
}

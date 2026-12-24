import { describe, expect, it } from 'vitest';
import type { Content } from '@plone/types';
import { SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';
import { socialMetaTags } from './contentMetaTags';

function pageWith(data: Record<string, unknown> | null) {
  return {
    '@id': 'http://localhost:8080/Plone/news',
    '@components': data
      ? { inherit: { [SETTINGS_BEHAVIOR]: { from: {}, data } } }
      : undefined,
  } as unknown as Content;
}

describe('socialMetaTags', () => {
  it('adds the Facebook app, the publisher and the X site of a shared page', () => {
    expect(
      socialMetaTags(
        pageWith({
          share_social_data: true,
          facebook_app_id: '123',
          facebook_username: 'PloneBr',
          x_username: 'ploneorgbr',
        }),
      ),
    ).toEqual([
      { property: 'fb:app_id', content: '123' },
      { property: 'og:article:publisher', content: 'PloneBr' },
      { name: 'twitter:site', content: '@ploneorgbr' },
    ]);
  });

  it('adds only the tags whose setting is filled in', () => {
    expect(
      socialMetaTags(
        pageWith({
          share_social_data: true,
          facebook_app_id: '',
          facebook_username: '',
          x_username: 'ploneorgbr',
        }),
      ),
    ).toEqual([{ name: 'twitter:site', content: '@ploneorgbr' }]);
  });

  it('adds nothing when the site does not share its social data', () => {
    expect(
      socialMetaTags(
        pageWith({
          share_social_data: false,
          facebook_app_id: '123',
          x_username: 'ploneorgbr',
        }),
      ),
    ).toEqual([]);
  });

  it('adds nothing when the page inherits no settings', () => {
    expect(socialMetaTags(pageWith(null))).toEqual([]);
  });
});

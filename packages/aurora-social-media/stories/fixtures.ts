/**
 * Fixtures of the stories. Not shipped with the add-on: the site's links are
 * the site's own, never example content of the package.
 */
import type { Content } from '@plone/types';
import { SETTINGS_BEHAVIOR } from '@plonegovbr/social-media';
import type { SocialLink } from '../types';
import type { Row } from '@plonegovbr/social-media';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    '@id': 'fx-x',
    id: 'x',
    title: 'X',
    href: [{ '@id': 'https://x.com/ploneorgbr', title: 'x.com/ploneorgbr' }],
  },
  {
    '@id': 'fx-facebook',
    id: 'facebook',
    title: 'Facebook',
    href: [{ '@id': 'https://facebook.com/PloneBr' }],
  },
  {
    '@id': 'fx-youtube',
    id: 'youtube',
    title: 'YouTube',
    href: [{ '@id': 'https://youtube.com/@plone' }],
  },
  {
    '@id': 'fx-github',
    id: 'github',
    title: 'GitHub',
    href: [{ '@id': 'https://github.com/plone' }],
  },
];

/** The links as the rows of an ordered list hold them. */
export const SOCIAL_ROWS = SOCIAL_LINKS as unknown as Row[];

/** A page that inherits the settings of its site, as the root loader gives it. */
export const PAGE = {
  '@id': 'http://localhost:8080/Plone/news',
  '@type': 'Document',
  title: 'News',
  '@components': {
    inherit: {
      [SETTINGS_BEHAVIOR]: {
        from: { '@id': 'http://localhost:8080/Plone', title: 'My site' },
        data: {
          share_social_data: true,
          facebook_app_id: '',
          facebook_username: 'PloneBr',
          x_username: 'ploneorgbr',
          social_links: SOCIAL_LINKS,
        },
      },
    },
  },
} as unknown as Content;

/** The schema-driven item of the social links, with its English labels. */
export const LINK_ROW = {
  '@id': 'fx-x',
  id: 'x',
  title: 'X',
  href: [{ '@id': 'https://x.com/ploneorgbr', title: 'x.com/ploneorgbr' }],
};

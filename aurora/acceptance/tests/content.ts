import type { APIRequestContext } from '@playwright/test';
import { authHeaders } from './login';

/**
 * The site's social settings, as the backend's `plonegovbr.socialmedia.settings`
 * behavior stores them: the fields at the top level of the body of the site.
 */
export const SITE_SOCIAL_LINKS = [
  {
    id: 'x',
    title: 'X',
    href: [{ '@id': 'https://x.com/ploneorgbr', title: 'x.com/ploneorgbr' }],
  },
  {
    id: 'facebook',
    title: 'Facebook',
    href: [{ '@id': 'https://facebook.com/PloneBr', title: 'facebook.com' }],
  },
];

/** Writes the social settings of the site, with Facebook and X usernames. */
export async function setSiteSocialSettings(
  request: APIRequestContext,
  apiURL: string,
  token: string,
) {
  const response = await request.patch(`${apiURL}`, {
    headers: authHeaders(token),
    data: {
      share_social_data: true,
      facebook_app_id: '123456789',
      social_links: SITE_SOCIAL_LINKS,
    },
  });
  if (!response.ok()) {
    throw new Error(
      `Setting the site's social links failed: ${response.status()}`,
    );
  }
}

/**
 * Creates a published news page with the given blocks, and returns its path.
 *
 * @param blocks The blocks, keyed by id, as plone.restapi stores them.
 * @param layout The ids of the blocks, in order.
 */
export async function createPublishedPage(
  request: APIRequestContext,
  apiURL: string,
  token: string,
  options: {
    id: string;
    title: string;
    blocks?: Record<string, unknown>;
    layout?: string[];
    extra?: Record<string, unknown>;
  },
) {
  const { id, title, blocks = {}, layout = [], extra = {} } = options;
  const created = await request.post(`${apiURL}/`, {
    headers: authHeaders(token),
    data: {
      '@type': 'Document',
      id,
      title,
      blocks,
      blocks_layout: { items: layout },
      ...extra,
    },
  });
  if (!created.ok()) {
    throw new Error(`Creating ${id} failed: ${created.status()}`);
  }
  const published = await request.post(`${apiURL}/${id}/@workflow/publish`, {
    headers: authHeaders(token),
    data: {},
  });
  if (!published.ok()) {
    throw new Error(`Publishing ${id} failed: ${published.status()}`);
  }
  return `/${id}`;
}

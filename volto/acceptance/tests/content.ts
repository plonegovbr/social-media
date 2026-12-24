import type { APIRequestContext, Page } from '@playwright/test';

export type RequestOptions = {
  apiURL?: string;
  username?: string;
  password?: string;
};

export type CreateContentParams = {
  contentType: string;
  id: string;
  title: string;
  /** The folder to create the content in, relative to the site. */
  path?: string;
  /** The blocks, keyed by id, as plone.restapi stores them. */
  blocks?: Record<string, unknown>;
  /** The ids of the blocks, in order. */
  layout?: string[];
  /** Any other field of the content. */
  extra?: Record<string, unknown>;
  /** Publish the content after creating it. */
  publish?: boolean;
};

/**
 * The site's social settings, as the backend's `plonegovbr.socialmedia.settings`
 * behavior stores them: the fields at the top level of the body of the site.
 * These are the same links the Aurora acceptance tests set.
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

function getRequestContext(requestOrPage: APIRequestContext | Page) {
  if ('request' in requestOrPage) return requestOrPage.request;
  return requestOrPage;
}

function getDefaultApiURL() {
  const hostname = process.env.BACKEND_HOST || '127.0.0.1';
  const siteId = process.env.SITE_ID || 'plone';
  return process.env.API_PATH || `http://${hostname}:55001/${siteId}`;
}

function basicAuthHeader(username: string, password: string) {
  const token = Buffer.from(`${username}:${password}`, 'utf8').toString(
    'base64',
  );
  return `Basic ${token}`;
}

function jsonHeaders(options: RequestOptions) {
  const username = options.username || 'admin';
  const password = options.password || 'secret';
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: basicAuthHeader(username, password),
  };
}

/**
 * Writes the social settings of the site: the Facebook App ID, the sharing of
 * the social data, and the Facebook and X profiles of `SITE_SOCIAL_LINKS`.
 *
 * @param requestOrPage The request context, or a page of the test.
 * @param requestOptions Where to write, and as whom.
 */
export async function setSiteSocialSettings(
  requestOrPage: APIRequestContext | Page,
  requestOptions: RequestOptions = {},
) {
  const request = getRequestContext(requestOrPage);
  const apiURL = requestOptions.apiURL || getDefaultApiURL();
  const response = await request.patch(`${apiURL}`, {
    headers: jsonHeaders(requestOptions),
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
 * Creates content through the REST API, and publishes it when asked to.
 *
 * @param requestOrPage The request context, or a page of the test.
 * @param params The content to create.
 * @param requestOptions Where to create it, and as whom.
 * @returns The path of the content on the frontend, such as `/my-page`.
 */
export async function createContent(
  requestOrPage: APIRequestContext | Page,
  params: CreateContentParams,
  requestOptions: RequestOptions = {},
) {
  const request = getRequestContext(requestOrPage);
  const apiURL = requestOptions.apiURL || getDefaultApiURL();
  const { contentType, id, title, path = '', publish = true } = params;
  const normalizedPath = path.replace(/^\/+|\/+$/g, '');
  const containerURL = normalizedPath
    ? `${apiURL}/${normalizedPath}`
    : `${apiURL}`;

  const created = await request.post(`${containerURL}/`, {
    headers: jsonHeaders(requestOptions),
    data: {
      '@type': contentType,
      id,
      title,
      blocks: params.blocks ?? {},
      blocks_layout: { items: params.layout ?? [] },
      ...params.extra,
    },
  });
  if (!created.ok()) {
    throw new Error(
      `Creating ${id} failed: POST ${containerURL}/ returned ${created.status()}`,
    );
  }

  const contentPath = [normalizedPath, id].filter(Boolean).join('/');
  if (publish) {
    const published = await request.post(
      `${apiURL}/${contentPath}/@workflow/publish`,
      { headers: jsonHeaders(requestOptions), data: {} },
    );
    if (!published.ok()) {
      throw new Error(`Publishing ${id} failed: ${published.status()}`);
    }
  }

  return `/${contentPath}`;
}

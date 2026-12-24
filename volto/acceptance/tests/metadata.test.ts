import { expect, test } from './test';
import { login } from './login';
import { createContent, setSiteSocialSettings } from './content';

const API_URL = process.env.API_PATH || 'http://127.0.0.1:55001/plone';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

test.describe('Social media tags of a page', () => {
  test('carries the Facebook app and the X site of the site settings', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'social-meta',
      title: 'Social meta',
      extra: { description: 'A page to share' },
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    // The tags are written into the head of the document by the page: wait
    // for one of them before reading the others.
    await expect(page.locator('head meta[name="twitter:card"]')).toHaveCount(1);
    await expect(
      page.locator('head meta[property="fb:app_id"]'),
    ).toHaveAttribute('content', '123456789');
    await expect(
      page.locator('head meta[property="og:article:publisher"]'),
    ).toHaveAttribute('content', 'PloneBr');
    await expect(
      page.locator('head meta[name="twitter:site"]'),
    ).toHaveAttribute('content', '@ploneorgbr');
  });

  test('describes the page to the social networks', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'social-meta-describe',
      title: 'Social meta describe',
      extra: { description: 'A page to share' },
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    await expect(
      page.locator('head meta[property="og:title"]'),
    ).toHaveAttribute('content', 'Social meta describe');
    await expect(
      page.locator('head meta[property="og:description"]'),
    ).toHaveAttribute('content', 'A page to share');
    await expect(
      page.locator('head meta[name="twitter:card"]'),
    ).toHaveAttribute('content', 'summary_large_image');
  });

  test('leaves the social tags out when the site does not share them', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const response = await request.patch(`${API_URL}`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Basic ${Buffer.from('admin:secret').toString('base64')}`,
      },
      data: { share_social_data: false },
    });
    expect(response.ok()).toBeTruthy();
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'social-meta-off',
      title: 'Social meta off',
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    await expect(page.locator('head meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('head meta[property="fb:app_id"]')).toHaveCount(
      0,
    );
    await expect(page.locator('head meta[name="twitter:site"]')).toHaveCount(0);
  });
});

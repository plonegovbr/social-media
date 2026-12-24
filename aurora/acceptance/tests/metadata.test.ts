import { expect, test } from './test';
import { login } from './login';
import { createPublishedPage, setSiteSocialSettings } from './content';

const API_URL = process.env.API_PATH || 'http://127.0.0.1:55001/plone';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3100';

test.describe('Social media tags of a page', () => {
  test('carries the Facebook app and the X site of the site settings', async ({
    page,
    request,
  }) => {
    const { token } = await login(page);
    await setSiteSocialSettings(request, API_URL, token);
    const path = await createPublishedPage(request, API_URL, token, {
      id: 'social-meta',
      title: 'Social meta',
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    await expect(page.locator('meta[property="fb:app_id"]')).toHaveAttribute(
      'content',
      '123456789',
    );
    await expect(
      page.locator('meta[property="og:article:publisher"]'),
    ).toHaveAttribute('content', 'PloneBr');
    await expect(page.locator('meta[name="twitter:site"]')).toHaveAttribute(
      'content',
      '@ploneorgbr',
    );
  });
});

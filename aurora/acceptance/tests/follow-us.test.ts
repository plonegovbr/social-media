import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createPublishedPage, setSiteSocialSettings } from './content';

const API_URL = process.env.API_PATH || 'http://127.0.0.1:55001/plone';

test.describe('Follow Us block', () => {
  test('shows the site links the block asks for, in its order', async ({
    page,
    request,
  }) => {
    const { token } = await login(page);
    await setSiteSocialSettings(request, API_URL, token);
    const path = await createPublishedPage(request, API_URL, token, {
      id: 'follow-us',
      title: 'Follow us page',
      blocks: {
        followus: {
          '@type': 'followUsBlock',
          title: 'Follow us',
          animate: false,
          allowedNetworks: [{ id: 'facebook' }, { id: 'x' }],
        },
      },
      layout: ['followus'],
    });

    await page.goto(
      `${process.env.FRONTEND_URL || 'http://localhost:3100'}${path}`,
    );
    await expect(
      page.getByRole('heading', { name: 'Follow us' }),
    ).toBeVisible();
    const links = page.locator('.follow_us a');
    await expect(links).toHaveCount(2);
    await expect(links.nth(0)).toHaveAttribute(
      'href',
      'https://facebook.com/PloneBr',
    );
    await expect(links.nth(1)).toHaveAttribute(
      'href',
      'https://x.com/ploneorgbr',
    );
    await expectNoAccessibilityViolations(page, { include: ['.follow_us'] });
  });

  test('shows the block in the editor, with the networks of the page', async ({
    page,
    request,
  }) => {
    const { token } = await login(page);
    await setSiteSocialSettings(request, API_URL, token);
    const path = await createPublishedPage(request, API_URL, token, {
      id: 'follow-us-edit',
      title: 'Follow us editor',
      blocks: {
        followus: { '@type': 'followUsBlock', title: 'Follow us' },
      },
      layout: ['followus'],
    });

    await page.goto(
      `${process.env.FRONTEND_URL || 'http://localhost:3100'}/@@edit${path}`,
    );
    await expect(page.locator('.follow_us').first()).toBeVisible();
    await expect(page.locator('.follow_us a')).toHaveCount(2);
  });
});

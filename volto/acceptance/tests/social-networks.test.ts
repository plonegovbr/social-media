import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createContent, setSiteSocialSettings } from './content';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

/**
 * The social networks list, one network, and the icon of a network, as the
 * Follow Us block shows them: the list is the component under test, the block
 * only the page that renders it.
 */
test.describe('Social networks', () => {
  test.beforeEach(async ({ page, request }) => {
    await login(page);
    await setSiteSocialSettings(request);
  });

  test('lists each network as an item, in the order of the block', async ({
    page,
    request,
  }) => {
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'networks-list',
      title: 'Networks list',
      blocks: {
        followus: {
          '@type': 'followUsBlock',
          title: 'Follow us',
          allowedNetworks: [{ id: 'x' }, { id: 'facebook' }],
        },
      },
      layout: ['followus'],
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    const items = page.locator('.follow_us ul.social-networks > li.item');
    await expect(items).toHaveCount(2);
    await expect(items.nth(0).locator('a')).toHaveAttribute(
      'href',
      'https://x.com/ploneorgbr',
    );
    await expect(items.nth(1).locator('a')).toHaveAttribute(
      'href',
      'https://facebook.com/PloneBr',
    );
    await expectNoAccessibilityViolations(page, {
      include: ['.follow_us .social-networks'],
    });
  });

  test('links each network to its profile, in a new tab', async ({
    page,
    request,
  }) => {
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'networks-link',
      title: 'Networks link',
      blocks: {
        followus: {
          '@type': 'followUsBlock',
          title: 'Follow us',
          allowedNetworks: [{ id: 'facebook' }],
        },
      },
      layout: ['followus'],
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    const link = page.locator('.follow_us a.social-network.facebook');
    await expect(link).toHaveAttribute('href', 'https://facebook.com/PloneBr');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('title', 'Facebook');
    await expect(link).toHaveAttribute('rel', /\bme\b/);
    await expectNoAccessibilityViolations(page, {
      include: ['.follow_us .social-networks'],
    });
  });

  test('draws the icon of a network, named by the network', async ({
    page,
    request,
  }) => {
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'networks-icon',
      title: 'Networks icon',
      blocks: {
        followus: {
          '@type': 'followUsBlock',
          title: 'Follow us',
          allowedNetworks: [{ id: 'facebook' }],
        },
      },
      layout: ['followus'],
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    const icon = page.locator('.follow_us a.social-network.facebook svg');
    await expect(icon).toHaveClass(/social-network/);
    await expect(icon.locator(':scope > title')).toHaveText('Facebook');
    await expectNoAccessibilityViolations(page, {
      include: ['.follow_us .social-networks'],
    });
  });
});

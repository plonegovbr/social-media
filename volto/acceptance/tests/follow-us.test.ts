import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createContent, setSiteSocialSettings } from './content';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

test.describe('Follow Us block', () => {
  test('shows the site links the block asks for, in its order', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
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

    await page.goto(`${FRONTEND_URL}${path}`);
    await expect(page.locator('.follow_us .title')).toHaveText('Follow us');
    const links = page.locator('.follow_us .social-networks a');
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
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'follow-us-edit',
      title: 'Follow us editor',
      blocks: {
        followus: { '@type': 'followUsBlock', title: 'Follow us' },
      },
      layout: ['followus'],
    });

    await page.goto(`${FRONTEND_URL}${path}/edit`);
    await expect(page.locator('.follow_us').first()).toBeVisible();
    // Without a filter the block shows every link of the site.
    await expect(page.locator('.follow_us .social-networks a')).toHaveCount(2);
    await expectNoAccessibilityViolations(page, { include: ['.follow_us'] });
  });

  test('edits the headline of the block in the sidebar', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'follow-us-sidebar',
      title: 'Follow us sidebar',
      blocks: {
        followus: {
          '@type': 'followUsBlock',
          title: 'Follow us',
          allowedNetworks: [{ id: 'facebook' }, { id: 'x' }],
        },
      },
      layout: ['followus'],
    });

    await page.goto(`${FRONTEND_URL}${path}/edit`);
    // Selecting the block opens its data in the sidebar.
    await page.locator('.follow_us .title').click();
    const headline = page.getByLabel('Headline', { exact: true });
    await expect(headline).toHaveValue('Follow us');
    await headline.fill('Our networks');
    await expect(page.locator('.follow_us .title')).toHaveText('Our networks');
    await expectNoAccessibilityViolations(page, { include: ['.follow_us'] });
  });

  test('lists the networks the block filters, in the sidebar', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'follow-us-filter',
      title: 'Follow us filter',
      blocks: {
        followus: {
          '@type': 'followUsBlock',
          title: 'Follow us',
          allowedNetworks: [{ id: 'facebook' }, { id: 'x' }],
        },
      },
      layout: ['followus'],
    });

    await page.goto(`${FRONTEND_URL}${path}/edit`);
    await page.locator('.follow_us .title').click();
    await page.getByText('Filter Networks', { exact: true }).click();
    // One row per network the block filters, the site's order aside.
    await expect(
      page.locator('.social-media-ordered-list__table tbody tr'),
    ).toHaveCount(2);
    await expectNoAccessibilityViolations(page, {
      include: ['.social-media-ordered-list'],
    });
  });
});

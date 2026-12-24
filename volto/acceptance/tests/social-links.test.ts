import type { Page } from '@playwright/test';
import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createContent, setSiteSocialSettings } from './content';

const API_URL = process.env.API_PATH || 'http://127.0.0.1:55001/plone';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

const GITHUB_LINK = {
  id: 'github',
  title: 'Plone on GitHub',
  href: [{ '@id': 'https://github.com/plone' }],
};

const YOUTUBE_LINK = {
  id: 'youtube',
  title: 'Plone on YouTube',
  href: [{ '@id': 'https://youtube.com/@plone' }],
};

/** The table of the links of a page, in the Social Media tab of its form. */
function linksTable(page: Page) {
  return page.locator('.social-media-ordered-list__table');
}

/** Opens the Social Media tab of the content form, where the links are. */
async function openSocialMediaTab(page: Page) {
  await page
    .locator('.tabular.menu .item', { hasText: 'Social Media' })
    .click();
}

test.describe('Social links edit widget', () => {
  test('adds, edits and removes a link, and asks before a deletion', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'social-links-edit',
      title: 'Social links editor',
    });

    await page.goto(`${FRONTEND_URL}${path}/edit`);
    await openSocialMediaTab(page);
    const table = linksTable(page);
    await expect(table).toBeVisible();
    await expect(page.getByText('Nothing has been added yet.')).toBeVisible();

    // Add a link: a network, a title and a target
    await page.getByRole('button', { name: 'Add Link', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('combobox', { name: 'Network' }).click();
    await page.getByRole('option', { name: 'GitHub', exact: true }).click();
    await dialog.getByLabel('Title', { exact: true }).fill('Plone on GitHub');
    await dialog
      .getByPlaceholder('No items selected')
      .fill('https://github.com/plone');
    await dialog.getByPlaceholder('No items selected').press('Enter');
    await dialog.getByRole('button', { name: 'Save', exact: true }).click();
    const row = table.locator('tbody tr', { hasText: 'Plone on GitHub' });
    await expect(row).toHaveCount(1);

    // Edit its title
    await row.getByRole('button', { name: 'Edit', exact: true }).click();
    await dialog.getByLabel('Title', { exact: true }).fill('Plone GitHub');
    await dialog.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(
      table.locator('tbody tr', { hasText: 'Plone GitHub' }),
    ).toHaveCount(1);

    // Removing asks first: cancelling keeps the link
    await table
      .locator('tbody tr', { hasText: 'Plone GitHub' })
      .getByRole('button', { name: 'Delete', exact: true })
      .click();
    await expect(page.locator('[data-action="confirm"]')).toBeVisible();
    await page.locator('[data-action="cancel"]').click();
    await expect(
      table.locator('tbody tr', { hasText: 'Plone GitHub' }),
    ).toHaveCount(1);

    // Removing it for good
    await table
      .locator('tbody tr', { hasText: 'Plone GitHub' })
      .getByRole('button', { name: 'Delete', exact: true })
      .click();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.getByText('Nothing has been added yet.')).toBeVisible();

    await expectNoAccessibilityViolations(page, {
      include: ['.social-media-ordered-list'],
    });
  });

  test('reorders the links with the keyboard, and saves the order', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'social-links-reorder',
      title: 'Social links reorder',
      extra: { social_links: [GITHUB_LINK, YOUTUBE_LINK] },
    });

    await page.goto(`${FRONTEND_URL}${path}/edit`);
    await openSocialMediaTab(page);
    const table = linksTable(page);
    const rows = table.locator('tbody tr');
    await expect(rows).toHaveCount(2);
    await expect(rows.nth(0)).toContainText('Plone on GitHub');

    // The handle of the first row picks the row up, moves it down one row,
    // and drops it.
    const handle = rows.nth(0).getByRole('button', { name: /^Move / });
    await handle.focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Space');
    await expect(rows.nth(0)).toContainText('Plone on YouTube');
    await expect(rows.nth(1)).toContainText('Plone on GitHub');

    // The order is saved with the content.
    await page.locator('#toolbar-save').click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    const saved = await request.get(`${API_URL}${path}`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Basic ${Buffer.from('admin:secret').toString('base64')}`,
      },
    });
    const body = (await saved.json()) as { social_links: { id: string }[] };
    expect(body.social_links.map((link) => link.id)).toEqual([
      'youtube',
      'github',
    ]);

    await expectNoAccessibilityViolations(page, {
      include: ['.social-media-ordered-list'],
    });
  });
});

test.describe('Social links view widget', () => {
  test('shows the links of a person as icons, on the content view', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'person',
      id: 'social-links-view',
      title: 'Social links view',
      extra: { social_links: [YOUTUBE_LINK] },
      publish: false,
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    const link = page.locator('.social-links.widget a.social-network.youtube');
    await expect(link).toHaveAttribute('href', 'https://youtube.com/@plone');
    await expect(link).toHaveAttribute('title', 'Plone on YouTube');
    await expectNoAccessibilityViolations(page, {
      include: ['.social-links.widget'],
    });
  });
});

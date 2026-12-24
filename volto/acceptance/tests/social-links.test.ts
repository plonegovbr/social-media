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

/**
 * Opens the Social Media section of the content form, where the links are.
 * Volto shows the fieldsets of a page as accordions in the sidebar.
 */
async function openSocialMediaTab(page: Page) {
  const title = page
    .locator('.accordion .title', { hasText: 'Social Media' })
    .first();
  // Volto may open the section already: a click would close it again.
  const isOpen = await title.evaluate((el) => el.classList.contains('active'));
  if (!isOpen) {
    await title.click();
  }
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
    // The network is a react-select: its input is labelled, and hidden, so it
    // is focused and opened from the keyboard.
    await dialog.getByLabel('Network', { exact: true }).focus();
    await page.keyboard.press('ArrowDown');
    // react-select renders its menu items without the option role.
    await dialog.getByText('GitHub', { exact: true }).click();
    // The page's own Title field has the same id: the dialog's is scoped.
    await dialog.locator('#field-title').fill('Plone on GitHub');
    await dialog
      .getByPlaceholder('No items selected')
      .fill('https://github.com/plone');
    await dialog.getByPlaceholder('No items selected').press('Enter');
    await dialog.getByRole('button', { name: 'Save', exact: true }).click();
    const row = table.locator('tbody tr', { hasText: 'Plone on GitHub' });
    await expect(row).toHaveCount(1);

    // Edit its title
    await row.getByRole('button', { name: 'Edit', exact: true }).click();
    await dialog.locator('#field-title').fill('Plone GitHub');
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
    await expect(handle).toHaveAttribute('aria-pressed', 'true');
    // dnd-kit starts the drag asynchronously: a key pressed straight after the
    // pick-up can be applied before the drag exists.
    await page.waitForTimeout(400);
    await page.keyboard.press('ArrowDown');
    await expect(
      page.getByText('moved over droppable area', { exact: false }),
    ).toBeAttached();
    // dnd-kit measures the rows after the move, asynchronously: a drop that
    // comes straight after the key can land on the row it started from.
    await page.waitForTimeout(300);
    await page.keyboard.press('Space');
    await expect(rows.nth(0)).toContainText('Plone on YouTube');
    await expect(rows.nth(1)).toContainText('Plone on GitHub');
    await expectNoAccessibilityViolations(page, {
      include: ['.social-media-ordered-list'],
    });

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

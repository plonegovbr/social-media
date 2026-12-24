import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createPublishedPage, setSiteSocialSettings } from './content';

const API_URL = process.env.API_PATH || 'http://127.0.0.1:55001/plone';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3100';

test.describe('Social links of a page', () => {
  // KNOWN GAP: the Aurora edit form shows no `social_links` table, even after
  // the Settings sidebar is opened (no grid named "Social links").
  test.fixme('edits the links of a page in the table, and asks before a deletion', async ({
    page,
    request,
  }) => {
    const { token } = await login(page);
    const path = await createPublishedPage(request, API_URL, token, {
      id: 'social-links-edit',
      title: 'Social links editor',
    });

    await page.goto(`${FRONTEND_URL}/@@edit${path}`);
    // The fields of a page are in the sidebar's Settings.
    await page.getByRole('button', { name: 'Settings' }).click();
    const table = page.getByRole('grid', { name: 'Social links' });
    await expect(table).toBeVisible();
    await expect(table.getByText('Nothing has been added yet.')).toBeVisible();

    // Add a link: a network, a title and a target
    await page.getByRole('button', { name: 'Add Link' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: /Network/ }).click();
    await page.getByRole('option', { name: 'GitHub' }).click();
    await dialog
      .getByRole('textbox', { name: 'Title' })
      .fill('Plone on GitHub');
    await dialog
      .getByRole('textbox', { name: 'Link' })
      .fill('https://github.com/plone');
    await dialog.getByRole('button', { name: 'Save' }).click();
    await expect(table.getByRole('row')).toHaveCount(2);

    // Delete it, once the question is answered
    await page.getByRole('button', { name: 'Delete GitHub' }).click();
    const question = page.getByRole('alertdialog');
    await expect(question).toBeVisible();
    await question.getByRole('button', { name: 'Delete' }).click();
    await expect(table.getByText('Nothing has been added yet.')).toBeVisible();

    await expectNoAccessibilityViolations(page, {
      include: ['.social-media-ordered-list'],
      disabledRules: ['empty-table-header'],
    });
  });

  // KNOWN GAP (publicui alpha.20): publicui does not render the `social_links`
  // field of a page on its content view.
  test.fixme('shows the links of the page as icons, on the content view', async ({
    page,
    request,
  }) => {
    const { token } = await login(page);
    await setSiteSocialSettings(request, API_URL, token);
    const path = await createPublishedPage(request, API_URL, token, {
      id: 'social-links-view',
      title: 'Social links view',
      extra: {
        social_links: [
          {
            id: 'youtube',
            title: 'YouTube',
            href: [{ '@id': 'https://youtube.com/@plone' }],
          },
        ],
      },
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    await expect(page.getByRole('link', { name: 'YouTube' })).toHaveAttribute(
      'href',
      'https://youtube.com/@plone',
    );
    await expectNoAccessibilityViolations(page, {
      include: ['.social-links'],
    });
  });
});

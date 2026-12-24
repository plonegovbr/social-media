import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createPublishedPage, setSiteSocialSettings } from './content';

const API_URL = process.env.API_PATH || 'http://127.0.0.1:55001/plone';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3100';

test.describe('Footer links', () => {
  // The footer shows the `followUs` slot of the theme, so it needs a theme
  // that places the slot: the links are the site's, on every page.
  // KNOWN GAP (publicui alpha.20): the Follow Us slot is registered on `footer`,
  // but the production footer renders only the main footer, without the links.
  test.fixme('shows the social links of the site in the footer', async ({
    page,
    request,
  }) => {
    const { token } = await login(page);
    await setSiteSocialSettings(request, API_URL, token);
    const path = await createPublishedPage(request, API_URL, token, {
      id: 'footer-links',
      title: 'Footer links',
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    const footer = page.locator('.footer_follow_us');
    await expect(
      footer.getByRole('link', { name: 'Facebook' }),
    ).toHaveAttribute('href', 'https://facebook.com/PloneBr');
    await expect(
      footer.getByRole('link', { name: 'X (Twitter)' }),
    ).toBeVisible();
    await expectNoAccessibilityViolations(page, {
      include: ['.footer_follow_us'],
    });
  });
});

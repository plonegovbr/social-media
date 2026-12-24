import { expect, test } from './test';
import { login } from './login';
import { expectNoAccessibilityViolations } from './accessibility';
import { createContent, setSiteSocialSettings } from './content';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

test.describe('FollowUs slot and footer links', () => {
  // The light theme's footer renders the `followUs` slot, which this add-on
  // fills with the site's links, on every page. The slot is only rendered when
  // the site has links, so the test sets them first.
  test('shows the social links of the site in the footer', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'footer-links',
      title: 'Footer links',
    });

    await page.goto(`${FRONTEND_URL}${path}`);
    const footer = page.locator('#footer');
    await expect(footer.locator('.follow-us .social-networks a')).toHaveCount(
      2,
    );
    await expect(
      footer.getByRole('link', { name: 'Facebook', exact: true }),
    ).toHaveAttribute('href', 'https://facebook.com/PloneBr');
    await expect(
      footer.getByRole('link', { name: 'X', exact: true }),
    ).toHaveAttribute('href', 'https://x.com/ploneorgbr');
    await expectNoAccessibilityViolations(page, {
      include: ['#footer .follow-us'],
    });
  });

  test('shows the footer in the editor, with the links the page holds', async ({
    page,
    request,
  }) => {
    await login(page);
    await setSiteSocialSettings(request);
    const path = await createContent(request, {
      contentType: 'Document',
      id: 'footer-links-again',
      title: 'Footer links again',
    });

    // The editor shows the links the page holds, not the site's, as main does:
    // this page holds none, so its footer in the editor has no links. The
    // view of the page shows the site's links (first test).
    await page.goto(`${FRONTEND_URL}${path}/edit`);
    await expect(page.locator('#footer')).toBeVisible();
    await expect(
      page.locator('#footer .follow-us .social-networks a'),
    ).toHaveCount(0);
  });
});

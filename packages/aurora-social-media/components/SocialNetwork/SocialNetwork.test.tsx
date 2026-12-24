import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { SocialNetwork } from './SocialNetwork';

describe('SocialNetwork', () => {
  it('is a link to the profile, named by the network', () => {
    render(
      <SocialNetwork
        id="mastodon"
        title="Mastodon"
        href="https://mastodon.social/@plone"
      />,
    );
    const link = screen.getByRole('link', { name: 'Mastodon' });
    expect(link).toHaveAttribute('href', 'https://mastodon.social/@plone');
    expect(link).toHaveAttribute('data-network', 'mastodon');
  });

  it('opens the profile in a new tab without leaking the opener', () => {
    render(
      <SocialNetwork
        id="mastodon"
        title="Mastodon"
        href="https://example.org"
      />,
    );
    const link = screen.getByRole('link', { name: 'Mastodon' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SocialNetwork
        id="mastodon"
        title="Mastodon"
        href="https://example.org"
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});

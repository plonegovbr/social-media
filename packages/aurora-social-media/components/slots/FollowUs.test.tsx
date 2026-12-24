import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import config from '@plone/registry';
import { FollowUs } from './FollowUs';

describe('FollowUs slot', () => {
  it('shows the links of the project configuration when the site has none', () => {
    config.settings = {
      ...config.settings,
      socialNetworks: [
        {
          id: 'github',
          title: 'GitHub',
          href: [{ '@id': 'https://github.com/plone' }],
        },
      ],
    } as typeof config.settings;
    render(<FollowUs />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/plone',
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<FollowUs />);
    expect((await axe(container)).violations).toEqual([]);
  });
});

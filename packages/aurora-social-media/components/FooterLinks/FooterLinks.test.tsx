import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import type { SocialLink } from '../../types';
import { FooterLinks } from './FooterLinks';

const LINKS: SocialLink[] = [
  {
    '@id': 'x-1',
    id: 'x',
    title: 'X',
    href: [{ '@id': 'https://x.com/ploneorgbr' }],
  },
  {
    '@id': 'yt-1',
    id: 'youtube',
    title: 'YouTube',
    href: [{ '@id': 'https://youtube.com/@plone' }],
  },
];

describe('FooterLinks', () => {
  it('shows the headline above the links', () => {
    render(<FooterLinks title="Follow us" networks={LINKS} />);
    expect(screen.getByRole('heading', { name: 'Follow us' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'X' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'YouTube' })).toBeVisible();
  });

  it('shows no headline when none is given', () => {
    render(<FooterLinks networks={LINKS} />);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('shows the site links when none are given, which are none here', () => {
    render(<FooterLinks />);
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FooterLinks title="Follow us" networks={LINKS} />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});

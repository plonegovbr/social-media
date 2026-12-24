import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import type { SocialLink } from '../../types';
import { SocialNetworks } from './SocialNetworks';

const LINKS: SocialLink[] = [
  {
    '@id': 'x-1',
    id: 'x',
    title: 'X',
    href: [{ '@id': 'https://x.com/ploneorgbr' }],
  },
  {
    '@id': 'fb-1',
    id: 'facebook',
    href: [{ '@id': 'https://facebook.com/PloneBr' }],
  },
  {
    '@id': 'gh-1',
    id: 'github',
    title: 'GitHub',
    href: [],
  },
];

describe('SocialNetworks', () => {
  it('shows a link for each network that has a target, in order', () => {
    render(<SocialNetworks networks={LINKS} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByRole('link', { name: 'X' })).toHaveAttribute(
      'href',
      'https://x.com/ploneorgbr',
    );
  });

  it('names a link without a title by its network', () => {
    render(<SocialNetworks networks={LINKS} />);
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      'https://facebook.com/PloneBr',
    );
  });

  it('leaves out a link without a target', () => {
    render(<SocialNetworks networks={LINKS} />);
    expect(screen.queryByRole('link', { name: 'GitHub' })).toBeNull();
  });

  it("opens each profile in a new tab, marked as the site's own", () => {
    render(<SocialNetworks networks={LINKS} />);
    const link = screen.getByRole('link', { name: 'X' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('me');
  });

  it('shows no items for an empty list', () => {
    render(<SocialNetworks networks={[]} />);
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SocialNetworks networks={LINKS} />);
    expect((await axe(container)).violations).toEqual([]);
  });
});

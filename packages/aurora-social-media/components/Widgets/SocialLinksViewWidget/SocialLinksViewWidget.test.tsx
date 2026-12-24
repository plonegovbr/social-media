import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { SocialLinksViewWidget } from './SocialLinksViewWidget';

const LINKS = [
  {
    '@id': 'x-1',
    id: 'x',
    title: 'X',
    href: [{ '@id': 'https://x.com/ploneorgbr' }],
  },
];

describe('SocialLinksViewWidget', () => {
  it('shows the links of the field as icons', () => {
    render(<SocialLinksViewWidget value={LINKS} />);
    expect(screen.getByRole('link', { name: 'X' })).toHaveAttribute(
      'href',
      'https://x.com/ploneorgbr',
    );
  });

  it('shows nothing for an empty field', () => {
    const { container } = render(<SocialLinksViewWidget value={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SocialLinksViewWidget value={LINKS} />);
    expect((await axe(container)).violations).toEqual([]);
  });
});

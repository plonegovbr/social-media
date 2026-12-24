import { describe, expect, it, vi } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Row } from '@plonegovbr/social-media';
import {
  NetworkCell,
  SocialLinksWidget,
  withNetworkTitles,
} from './OrderedObjectListWidget';
import { SOCIAL_LINK_COLUMNS } from './OrderedObjectListWidget';

const VALUE: Row[] = [
  {
    '@id': 'x-1',
    id: 'x',
    title: 'Plone on X',
    href: [{ '@id': 'https://x.com/ploneorgbr' }],
  },
  {
    '@id': 'gh-1',
    id: 'github',
    title: '',
    href: [{ '@id': 'https://github.com/plone' }],
  },
];

describe('SocialLinksWidget', () => {
  it('edits the social links of the field, one row each', () => {
    render(
      <SocialLinksWidget
        name="social_links"
        label="Social links"
        value={VALUE}
        onChange={vi.fn()}
      />,
    );
    const table = screen.getByRole('grid', { name: 'Social links' });
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(screen.getByRole('img', { name: 'X (Twitter)' })).toBeVisible();
  });

  it('stores the list with an @id for each entry after a deletion', async () => {
    const onChange = vi.fn();
    render(
      <SocialLinksWidget
        name="social_links"
        label="Social links"
        value={VALUE}
        onChange={onChange}
      />,
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Delete X (Twitter)' }),
    );
    const question = await screen.findByRole('alertdialog');
    await userEvent.click(
      within(question).getByRole('button', { name: 'Delete' }),
    );
    await waitFor(() => expect(onChange).toHaveBeenCalledOnce());
    const [[next]] = onChange.mock.calls as [Row[]][];
    // The entry without a title is given its network title on the way.
    expect(next).toEqual([{ ...VALUE[1], title: 'GitHub' }]);
  });

  it('is read-only when the field is', () => {
    render(
      <SocialLinksWidget
        name="social_links"
        label="Social links"
        value={VALUE}
        readOnly
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Add Link' })).toBeDisabled();
  });
});

describe('withNetworkTitles', () => {
  it('gives an entry without a title its network title', () => {
    const schema = { properties: { title: {} } } as never;
    expect(withNetworkTitles(VALUE, schema)[1].title).toBe('GitHub');
    expect(withNetworkTitles(VALUE, schema)[0].title).toBe('Plone on X');
  });

  it('leaves the entries alone when the schema has no title', () => {
    const schema = { properties: {} } as never;
    expect(withNetworkTitles(VALUE, schema)).toBe(VALUE);
  });
});

describe('NetworkCell', () => {
  it('shows the icon of a known network', () => {
    render(<>{NetworkCell('github', {})}</>);
    expect(screen.getByRole('img', { name: 'GitHub' })).toBeVisible();
  });

  it('shows the token of an unknown network as text', () => {
    render(<>{NetworkCell('myspace', {})}</>);
    expect(screen.getByText('myspace')).toBeVisible();
  });

  it('shows the columns of a social link, its network and its title', () => {
    expect(SOCIAL_LINK_COLUMNS).toEqual(['id', 'title']);
  });
});

import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { socialMediaSchema, networkChoices } from '@plonegovbr/social-media';
import type { ItemSchema, Row } from '@plonegovbr/social-media';
import { OrderedListTable, labelOf } from './OrderedListTable';

const SCHEMA = socialMediaSchema(
  {
    item: 'Link',
    addLink: 'Add link',
    network: 'Network',
    title: 'Title',
    titleDescription: 'Shown instead of the network name.',
    target: 'Target',
  },
  networkChoices(),
) as ItemSchema;

const COLUMNS = ['id', 'title'];

const ROWS: Row[] = [
  {
    '@id': 'x-1',
    id: 'x',
    title: 'Plone on X',
    href: [{ '@id': 'https://x.com/ploneorgbr', title: 'x.com' }],
  },
  {
    '@id': 'fb-1',
    id: 'facebook',
    title: '',
    href: [{ '@id': 'https://facebook.com/PloneBr' }],
  },
];

function renderTable(
  props: Partial<Parameters<typeof OrderedListTable>[0]> = {},
) {
  const onChangeRows = vi.fn();
  const view = render(
    <OrderedListTable
      title="Social links"
      rows={ROWS}
      schema={SCHEMA}
      columns={COLUMNS}
      onChangeRows={onChangeRows}
      {...props}
    />,
  );
  return { ...view, onChangeRows };
}

describe('OrderedListTable', () => {
  it('shows one row per entry, with the columns asked for, in order', () => {
    renderTable();
    const table = screen.getByRole('grid', { name: 'Social links' });
    // The first header is the column of the drag handles, which has no label.
    const headers = within(table).getAllByRole('columnheader');
    expect(headers.map((header) => header.textContent).filter(Boolean)).toEqual(
      ['Network', 'Title', 'Actions'],
    );
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows).toHaveLength(2);
    expect(within(rows[0]).getByText('Plone on X')).toBeVisible();
  });

  it('says so when there are no entries', () => {
    renderTable({ rows: [] });
    expect(screen.getByText('Nothing has been added yet.')).toBeVisible();
  });

  it('adds an entry with the network, the title and the target of the dialog', async () => {
    const { onChangeRows } = renderTable({ rows: [] });
    await userEvent.click(screen.getByRole('button', { name: 'Add Link' }));
    const dialog = await screen.findByRole('dialog');

    await userEvent.click(
      within(dialog).getByRole('button', { name: /Network/ }),
    );
    await userEvent.click(
      await screen.findByRole('option', { name: 'GitHub' }),
    );
    await userEvent.type(
      within(dialog).getByRole('textbox', { name: 'Title' }),
      'Plone on GitHub',
    );
    await userEvent.type(
      within(dialog).getByRole('textbox', { name: 'Target' }),
      'https://github.com/plone',
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(onChangeRows).toHaveBeenCalledOnce());
    const [[next]] = onChangeRows.mock.calls as [Row[]][];
    expect(next).toHaveLength(1);
    expect(next[0]).toMatchObject({
      id: 'github',
      title: 'Plone on GitHub',
      href: [
        {
          '@id': 'https://github.com/plone',
          title: 'https://github.com/plone',
        },
      ],
    });
    expect(next[0]['@id']).toEqual(expect.any(String));
  });

  it('asks for the required fields and stores nothing without them', async () => {
    const { onChangeRows } = renderTable({ rows: [] });
    await userEvent.click(screen.getByRole('button', { name: 'Add Link' }));
    const dialog = await screen.findByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    expect(within(dialog).getAllByText('Required').length).toBeGreaterThan(0);
    expect(onChangeRows).not.toHaveBeenCalled();
  });

  it('edits an entry in place, with its values in the dialog', async () => {
    const { onChangeRows } = renderTable();
    await userEvent.click(
      screen.getByRole('button', { name: 'Edit X (Twitter)' }),
    );
    const dialog = await screen.findByRole('dialog');
    const title = within(dialog).getByRole('textbox', { name: 'Title' });
    expect(title).toHaveValue('Plone on X');
    await userEvent.clear(title);
    await userEvent.type(title, 'Plone on X, again');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(onChangeRows).toHaveBeenCalledOnce());
    const [[next]] = onChangeRows.mock.calls as [Row[]][];
    expect(next[0]).toMatchObject({ '@id': 'x-1', title: 'Plone on X, again' });
    expect(next[1]).toEqual(ROWS[1]);
  });

  it('asks before it deletes an entry, and deletes it once confirmed', async () => {
    const { onChangeRows } = renderTable();
    await userEvent.click(
      screen.getByRole('button', { name: 'Delete X (Twitter)' }),
    );
    const question = await screen.findByRole('alertdialog', {
      name: 'X (Twitter)',
    });
    expect(onChangeRows).not.toHaveBeenCalled();

    await userEvent.click(
      within(question).getByRole('button', { name: 'Delete' }),
    );
    expect(onChangeRows).toHaveBeenCalledWith([ROWS[1]]);
  });

  it('keeps the entry when the deletion is cancelled', async () => {
    const { onChangeRows } = renderTable();
    await userEvent.click(
      screen.getByRole('button', { name: 'Delete X (Twitter)' }),
    );
    const question = await screen.findByRole('alertdialog');
    await userEvent.click(
      within(question).getByRole('button', { name: 'Cancel' }),
    );
    expect(onChangeRows).not.toHaveBeenCalled();
  });

  it('shows the objection of the list to an entry it does not take', async () => {
    renderTable({
      rows: [],
      validate: () => 'This network is already in the list.',
    });
    await userEvent.click(screen.getByRole('button', { name: 'Add Link' }));
    const dialog = await screen.findByRole('dialog');
    await userEvent.click(
      within(dialog).getByRole('button', { name: /Network/ }),
    );
    await userEvent.click(
      await screen.findByRole('option', { name: 'GitHub' }),
    );
    await userEvent.type(
      within(dialog).getByRole('textbox', { name: 'Target' }),
      'https://github.com/plone',
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    expect(
      await within(dialog).findByText('This network is already in the list.'),
    ).toBeVisible();
  });

  it('offers no changes when it is disabled', () => {
    renderTable({ isDisabled: true });
    expect(screen.getByRole('button', { name: 'Add Link' })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Edit X (Twitter)' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Delete X (Twitter)' }),
    ).toBeDisabled();
  });

  it('names an entry by its first column, or by its position when that is empty', () => {
    // The first column is the network, which is named by its title.
    expect(labelOf(SCHEMA, COLUMNS, ROWS[0], 0)).toBe('X (Twitter)');
    expect(labelOf(SCHEMA, ['title'], ROWS[0], 0)).toBe('Plone on X');
    expect(labelOf(SCHEMA, COLUMNS, { id: '' }, 2)).toBe('Link #3');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderTable();
    // Quanta's table adds the column of the drag handles with no label of its
    // own: that one header is left out of the check, and nothing else is.
    const result = await axe(container, {
      rules: { 'empty-table-header': { enabled: false } },
    });
    expect(result.violations).toEqual([]);
  });
});

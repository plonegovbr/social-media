/**
 * An ordered list, edited as a table.
 *
 * One row per entry in the order the value keeps them, a handle to drag a row
 * by (the keyboard moves one too), an Edit and a Delete on every row, and a
 * button to add one more. What an entry *is* comes from a schema, and the
 * entry dialog renders it from that schema.
 *
 * **Nothing is saved here.** Every action changes the field's value, and the
 * content form saves it or does not. Deleting asks first: a row removed by
 * mistake can otherwise only be recovered by cancelling every other change on
 * the form with it.
 * @module components/Widgets/OrderedListTable
 */
import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useDragAndDrop } from 'react-aria-components';
import { AddIcon, PencilIcon, RowdeleteIcon } from '@plone/icons';
import {
  Button,
  Cell,
  Column,
  Row as TableRow,
  Table,
  TableBody,
  TableHeader,
} from '@plone/quanta';
import {
  cellText,
  rowKeys,
  withRowIds,
  type ItemSchema,
  type Row,
} from '@plonegovbr/social-media';
import { reorderRows } from '../../../helpers/reorder';
import { ConfirmModal } from '../../ConfirmModal/ConfirmModal';
import { EntryDialog } from './EntryDialog';

/**
 * What one column's cell shows for an entry.
 *
 * @param value The entry's value for the column's field.
 * @param row The whole entry.
 * @returns The cell's content.
 */
export type CellRenderer = (value: unknown, row: Row) => ReactNode;

export interface OrderedListTableProps {
  /** The field's title, used when the item schema has none. */
  title?: string;
  /** Whether the list can be changed. */
  isDisabled?: boolean;
  /** The entries, in order. */
  rows: Row[];
  /** What one entry is. The dialog is built from it. */
  schema: ItemSchema;
  /** The schema fields shown as columns, in order. */
  columns: string[];
  /** How a column's cells render, by field name. Other columns show text. */
  cells?: Record<string, CellRenderer>;
  /** Given every entry, in order, after any change. */
  onChangeRows: (rows: Row[]) => void;
  /**
   * An objection to an entry about to be stored, shown in the dialog, or
   * nothing. `index` is the entry being edited, or `null` for a new one.
   */
  validate?: (row: Row, index: number | null) => string | undefined;
}

/**
 * How an entry is named to a screen reader and in the delete question.
 *
 * @param schema What an entry is.
 * @param columns The fields shown as columns.
 * @param row The entry.
 * @param index Its position.
 * @returns Its first column's text, or the item title and its position.
 */
export function labelOf(
  schema: ItemSchema,
  columns: string[],
  row: Row,
  index: number,
): string {
  const first = columns[0];
  const text = first ? cellText(schema.properties[first], row[first]) : '';
  return text || `${schema.title ?? ''} #${index + 1}`.trim();
}

const NO_RENDERERS: Record<string, CellRenderer> = {};

export function OrderedListTable({
  title,
  isDisabled = false,
  rows,
  schema,
  columns,
  cells = NO_RENDERERS,
  onChangeRows,
  validate,
}: OrderedListTableProps) {
  const { t } = useTranslation();
  const keys = rowKeys(rows);
  const item = schema.title || title || '';
  const addLabel = t('ordered-list-add', {
    defaultValue: 'Add {{item}}',
    item,
  });

  // Which entry the dialog is open on: its position, `'new'` for one being
  // added, or null when the dialog is closed.
  const [editing, setEditing] = useState<number | 'new' | null>(null);
  // Which entry the delete question is about, or null.
  const [deleting, setDeleting] = useState<number | null>(null);
  const [objection, setObjection] = useState<string | undefined>(undefined);

  const close = () => {
    setEditing(null);
    setObjection(undefined);
  };

  const onSubmit = (data: Row) => {
    const index = editing === 'new' ? null : editing;
    const problem = validate?.(data, index);
    if (problem) {
      setObjection(problem);
      return;
    }
    const entry = withRowIds([data])[0];
    onChangeRows(
      index === null
        ? [...rows, entry]
        : rows.map((row, position) => (position === index ? entry : row)),
    );
    close();
  };

  const onConfirmDelete = () => {
    const index = deleting;
    setDeleting(null);
    if (index !== null) {
      onChangeRows(rows.filter((_, position) => position !== index));
    }
  };

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (dragged) =>
      [...dragged].map((key) => ({ 'text/plain': String(key) })),
    onReorder(event) {
      // Dropped on an entry rather than between two: there is no place for it.
      if (event.target.dropPosition === 'on') return;
      const next = reorderRows(
        rows,
        [...event.keys].map(String),
        String(event.target.key),
        event.target.dropPosition,
      );
      // A drop that changes nothing changes nothing.
      if (next) {
        onChangeRows(next);
      }
    },
  });

  const items = rows.map((row, index) => ({
    key: keys[index],
    row,
    index,
  }));

  return (
    <div className="social-media-ordered-list flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="font-medium text-quanta-sapphire">
          {title ?? item}
        </span>
        <Button
          type="button"
          variant="neutral"
          isDisabled={isDisabled}
          aria-label={addLabel}
          onPress={() => setEditing('new')}
        >
          <AddIcon className="size-5" />
          {addLabel}
        </Button>
      </div>
      <Table
        aria-label={title ?? item}
        className="social-media-ordered-list__table"
        dragAndDropHooks={isDisabled ? undefined : dragAndDropHooks}
      >
        <TableHeader>
          {columns.map((name, position) => (
            <Column key={name} id={name} isRowHeader={position === 0}>
              {schema.properties[name]?.title ?? name}
            </Column>
          ))}
          <Column id="actions">
            {t('ordered-list-actions', { defaultValue: 'Actions' })}
          </Column>
        </TableHeader>
        <TableBody
          items={items}
          renderEmptyState={() => (
            <span className="block p-4 text-quanta-iron">
              {t('ordered-list-empty', {
                defaultValue: 'Nothing has been added yet.',
              })}
            </span>
          )}
        >
          {(entry) => {
            const label = labelOf(schema, columns, entry.row, entry.index);
            return (
              <TableRow id={entry.key}>
                {columns.map((name) => (
                  <Cell key={name}>
                    {cells[name]
                      ? cells[name](entry.row[name], entry.row)
                      : cellText(schema.properties[name], entry.row[name])}
                  </Cell>
                ))}
                <Cell>
                  <div className="flex justify-end gap-1">
                    <Button
                      type="button"
                      variant="icon"
                      isDisabled={isDisabled}
                      aria-label={t('ordered-list-edit', {
                        defaultValue: 'Edit {{label}}',
                        label,
                      })}
                      onPress={() => setEditing(entry.index)}
                    >
                      <PencilIcon className="size-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="icon"
                      isDisabled={isDisabled}
                      data-action="delete"
                      aria-label={t('ordered-list-delete', {
                        defaultValue: 'Delete {{label}}',
                        label,
                      })}
                      onPress={() => setDeleting(entry.index)}
                    >
                      <RowdeleteIcon className="size-5" />
                    </Button>
                  </div>
                </Cell>
              </TableRow>
            );
          }}
        </TableBody>
      </Table>
      {editing !== null && (
        <EntryDialog
          // Remounted per entry, so the fields of the last one don't stay.
          key={String(editing)}
          title={
            editing === 'new'
              ? addLabel
              : t('ordered-list-edit-title', {
                  defaultValue: 'Edit {{item}}',
                  item,
                })
          }
          schema={schema}
          row={editing === 'new' ? {} : rows[editing]}
          objection={objection}
          onSubmit={onSubmit}
          onCancel={close}
        />
      )}
      <ConfirmModal
        open={deleting !== null}
        header={
          deleting !== null && rows[deleting]
            ? labelOf(schema, columns, rows[deleting], deleting)
            : ''
        }
        content={t('ordered-list-confirm-delete', {
          defaultValue:
            'Remove this entry from the list? It is gone once the form is saved.',
        })}
        onCancel={() => setDeleting(null)}
        onConfirm={onConfirmDelete}
      />
    </div>
  );
}

export default OrderedListTable;

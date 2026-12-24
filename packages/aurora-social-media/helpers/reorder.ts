/**
 * Moving entries of an ordered list, as a drag and drop reports it.
 * @module helpers/reorder
 */
import { rowKeys, type Row } from '@plonegovbr/social-media';

/** Where dropped entries go, relative to the entry they are dropped on. */
export type DropPosition = 'before' | 'after';

/**
 * The entries after some of them were dropped before or after another.
 *
 * @param rows The entries, in order.
 * @param moved The keys of the dragged entries, as `rowKeys` names them.
 * @param target The key of the entry they were dropped on. It must not be
 *   one of the moved entries.
 * @param position Whether they go before or after the target.
 * @returns The new order, or `null` when the drop changes nothing or names an
 *   entry the list does not have.
 */
export function reorderRows(
  rows: Row[],
  moved: string[],
  target: string,
  position: DropPosition,
): Row[] | null {
  const keys = rowKeys(rows);
  const movedSet = new Set(moved.filter((key) => keys.includes(key)));
  if (movedSet.size === 0 || movedSet.has(target) || !keys.includes(target)) {
    return null;
  }
  const remaining = keys.filter((key) => !movedSet.has(key));
  const at = remaining.indexOf(target) + (position === 'after' ? 1 : 0);
  const order = [
    ...remaining.slice(0, at),
    ...keys.filter((key) => movedSet.has(key)),
    ...remaining.slice(at),
  ];
  if (order.every((key, index) => key === keys[index])) {
    return null;
  }
  return order.map((key) => rows[keys.indexOf(key)]);
}

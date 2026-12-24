import { describe, expect, it } from 'vitest';
import { reorderRows } from './reorder';

const row = (id: string) => ({ '@id': id, id: id.toUpperCase() });
const ROWS = [row('a'), row('b'), row('c'), row('d')];
const idsOf = (rows: { '@id'?: string }[] | null) =>
  rows?.map((entry) => entry['@id']);

describe('reorderRows', () => {
  it('moves an entry before another', () => {
    expect(idsOf(reorderRows(ROWS, ['d'], 'b', 'before'))).toEqual([
      'a',
      'd',
      'b',
      'c',
    ]);
  });

  it('moves an entry after another', () => {
    expect(idsOf(reorderRows(ROWS, ['a'], 'c', 'after'))).toEqual([
      'b',
      'c',
      'a',
      'd',
    ]);
  });

  it('moves several entries together, keeping their order', () => {
    expect(idsOf(reorderRows(ROWS, ['b', 'd'], 'a', 'before'))).toEqual([
      'b',
      'd',
      'a',
      'c',
    ]);
  });

  it('moves an entry to the end of the list', () => {
    expect(idsOf(reorderRows(ROWS, ['a'], 'd', 'after'))).toEqual([
      'b',
      'c',
      'd',
      'a',
    ]);
  });

  it('changes nothing when an entry is dropped where it was', () => {
    expect(reorderRows(ROWS, ['b'], 'b', 'before')).toBeNull();
    expect(reorderRows(ROWS, ['b'], 'a', 'after')).toBeNull();
  });

  it('changes nothing for a target the list does not have', () => {
    expect(reorderRows(ROWS, ['a'], 'zz', 'before')).toBeNull();
  });

  it('keeps the entries themselves, not copies', () => {
    const next = reorderRows(ROWS, ['d'], 'a', 'before');
    expect(next?.[0]).toBe(ROWS[3]);
  });

  it('keys an entry without an @id by its position', () => {
    const plain = [{ id: 'x' }, { id: 'y' }];
    expect(reorderRows(plain, ['#1'], '#0', 'before')).toEqual([
      { id: 'y' },
      { id: 'x' },
    ]);
  });
});

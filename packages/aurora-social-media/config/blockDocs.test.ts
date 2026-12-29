/**
 * The docs of each block (`*.block.md`) are served by `@blocks-schema`, next
 * to the block's schema. These tests keep the docs and the registry in step.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import install from './blocks';

const here = path.dirname(fileURLToPath(import.meta.url));
const components = path.resolve(here, '..', 'components');

interface BlockDoc {
  file: string;
  block: string;
  body: string;
  examples: Record<string, unknown>[];
}

/** Every `*.block.md` under a folder, at any depth. */
function findDocs(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return findDocs(full);
    return name.endsWith('.block.md') ? [full] : [];
  });
}

/** Reads a docs file: its `block` in the frontmatter, and its `json` examples. */
function readDoc(file: string): BlockDoc {
  const text = readFileSync(file, 'utf-8');
  const match = text.match(/^---\nblock: (\S+)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file} has no block frontmatter`);
  const [, block, rest] = match;
  const body = rest.trim();
  const examples = [...body.matchAll(/```json\n([\s\S]*?)\n```/g)].map(
    ([, json]) => JSON.parse(json) as Record<string, unknown>,
  );
  return { file, block, body, examples };
}

const docs = findDocs(components).map(readDoc);

// The registry decides which blocks the add-on has
const { blocksConfig } = install({
  settings: {},
  blocks: { groupBlocksOrder: [], blocksConfig: {} },
  registerComponent: vi.fn(),
} as unknown as ConfigType).blocks as unknown as {
  blocksConfig: Record<string, BlockConfigBase>;
};

describe('the docs of the blocks', () => {
  it('has one docs file for each registered block, and no other', () => {
    expect(docs.map(({ block }) => block).sort()).toEqual(
      Object.keys(blocksConfig).sort(),
    );
  });

  it.each(docs)('$file is Markdown that the endpoint can use', (doc) => {
    // The first paragraph is the description in the list of blocks
    expect(doc.body).toMatch(/^[A-Z]/);
    // The endpoint puts each block under a level 2 heading
    expect(doc.body).not.toMatch(/^#{1,2} /m);
    expect(doc.examples.length).toBeGreaterThan(0);
    expect(doc.examples[0]['@type']).toBe(doc.block);
    for (const [, key] of doc.body.matchAll(/\{\{(\w+)\}\}/g)) {
      expect(blocksConfig[doc.block]).toHaveProperty(key);
    }
  });
});

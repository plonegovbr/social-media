import { describe, expect, it } from 'vitest';

import { NETWORKS, networkChoices, networkTitle } from './networks';

describe('networks', () => {
  it('lists every network once, by token', () => {
    const ids = NETWORKS.map((network) => network.id);

    expect(ids).toHaveLength(25);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('shows the title of a known network, and the token of an unknown one', () => {
    expect(networkTitle('x')).toBe('X (Twitter)');
    expect(networkTitle('unknown')).toBe('unknown');
  });

  it('offers the networks ordered by title', () => {
    const choices = networkChoices();

    expect(choices).toHaveLength(NETWORKS.length);
    expect(choices[0]).toEqual(['bluesky', 'BlueSky']);
    const titles = choices.map(([, title]) => title);
    expect([...titles].sort((a, b) => a.localeCompare(b))).toEqual(titles);
  });
});

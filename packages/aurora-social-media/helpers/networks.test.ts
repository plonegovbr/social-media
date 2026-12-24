import { describe, expect, it } from 'vitest';
import { NETWORK_ICONS } from '../config/networks';
import { getNetwork } from './networks';

describe('getNetwork', () => {
  it('is the network the registry holds, with its icon', () => {
    expect(getNetwork('x')).toEqual({
      id: 'x',
      title: 'X (Twitter)',
      icon: NETWORK_ICONS.x,
    });
  });

  it('is undefined for a network no utility is registered for', () => {
    expect(getNetwork('myspace')).toBeUndefined();
  });
});

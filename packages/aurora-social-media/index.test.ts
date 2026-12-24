import { describe, expect, it } from 'vitest';
import config from '@plone/registry';
import install from './index';

describe('install', () => {
  it('registers the add-on with the Aurora registry', () => {
    config.set('blocks', { blocksConfig: {}, plateBlocksConfig: {} } as never);
    config.set('widgets', { widget: {}, views: { widget: {} } } as never);
    config.set('slots', {} as never);
    config.set('utilities', {} as never);
    install(config);
    expect(config.blocks.blocksConfig.followUsBlock).toBeDefined();
    expect(config.getSlotComponents('followUs')).toContain('FollowUs');
    expect(config.getUtilities({ type: 'socialNetwork' }).length).toBe(25);
    expect(config.getUtilities({ type: 'rootContentSubRequest' }).length).toBe(
      1,
    );
    expect(config.getUtilities({ type: 'contentMetaTags' }).length).toBe(1);
  });
});

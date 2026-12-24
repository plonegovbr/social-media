import { beforeEach, describe, expect, it } from 'vitest';
import config from '@plone/registry';
import { NETWORKS } from '@plonegovbr/social-media';
import installBlocks, { FOLLOW_US_BLOCK } from './blocks';
import installContentMetaTags from './contentMetaTags';
import installNetworks, { NETWORK_ICONS } from './networks';
import installRootContent from './rootContent';
import installSlots from './slots';
import installWidgets from './widgets';
import { SocialLinksWidget } from '../components/Widgets/OrderedObjectListWidget/OrderedObjectListWidget';
import { SocialLinksViewWidget } from '../components/Widgets/SocialLinksViewWidget/SocialLinksViewWidget';
import { FollowUs } from '../components/slots/FollowUs';

// The registry of a fresh app: the sections the add-on writes to.
function resetRegistry() {
  config.set('blocks', { blocksConfig: {}, plateBlocksConfig: {} } as never);
  config.set('widgets', { widget: {}, views: { widget: {} } } as never);
  config.set('slots', {} as never);
  config.set('utilities', {} as never);
}

describe('networks', () => {
  it('has an icon for every network of the core', () => {
    for (const network of NETWORKS) {
      // Vite gives a small SVG as a data URI and a large one as a file URL.
      expect(NETWORK_ICONS[network.id], network.id).toMatch(
        /^(data:image\/svg\+xml|\/|https?:)/,
      );
    }
  });

  it('registers each network as a socialNetwork utility, with its icon', () => {
    resetRegistry();
    installNetworks(config);
    const found = config.getUtility({ type: 'socialNetwork', name: 'github' });
    expect(found).toHaveProperty('method');
    expect(
      (found as { method: () => { title: string; icon: string } }).method(),
    ).toMatchObject({
      id: 'github',
      title: 'GitHub',
      icon: NETWORK_ICONS.github,
    });
  });
});

describe('blocks', () => {
  beforeEach(resetRegistry);

  it('registers the Follow Us block under the id of the Volto block', () => {
    installBlocks(config);
    const block = config.blocks.blocksConfig.followUsBlock as unknown as {
      id: string;
      view: unknown;
      edit: unknown;
      blockSchema: unknown;
    };
    expect(block).toBe(FOLLOW_US_BLOCK);
    expect(block.id).toBe('followUsBlock');
    expect(block.view).toBeTypeOf('function');
    expect(block.edit).toBeTypeOf('function');
    expect(block.blockSchema).toBeTypeOf('function');
  });
});

describe('slots', () => {
  beforeEach(resetRegistry);

  it('registers the FollowUs component in the followUs slot', () => {
    installSlots(config);
    expect(config.getSlotComponents('followUs')).toContain('FollowUs');
    const [slot] = config.getSlotComponent('followUs', 'FollowUs');
    expect(slot.component).toBe(FollowUs);
  });
});

describe('widgets', () => {
  beforeEach(resetRegistry);

  it('registers the social links edit and view widgets', () => {
    installWidgets(config);
    expect(config.widgets.widget.social_media_object_list).toBe(
      SocialLinksWidget,
    );
    expect(config.widgets.views.widget.social_media_object_list).toBe(
      SocialLinksViewWidget,
    );
  });

  it('registers the socialMedia schema utility, with every network as a choice', () => {
    installWidgets(config);
    const found = config.getUtility({ type: 'schema', name: 'socialMedia' });
    const schema = (
      found as { method: () => { properties: { id: { choices: unknown[] } } } }
    ).method();
    expect(schema.properties.id.choices).toHaveLength(NETWORKS.length);
  });
});

describe('content metadata tags and root content', () => {
  beforeEach(resetRegistry);

  it('registers the metadata utility and the settings sub-request', () => {
    installContentMetaTags(config);
    installRootContent(config);
    expect(
      config.getUtilities({ type: 'contentMetaTags' }).length,
    ).toBeGreaterThan(0);
    expect(
      config.getUtilities({ type: 'rootContentSubRequest' }).length,
    ).toBeGreaterThan(0);
  });
});

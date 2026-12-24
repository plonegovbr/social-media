import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import { ShareIcon } from '@plone/icons';
import { FollowUsEdit } from '../components/Blocks/FollowUs/FollowUsEdit';
import { FollowUsView } from '../components/Blocks/FollowUs/FollowUsView';
import { followUsSchema } from '../components/Blocks/FollowUs/schema';

/**
 * The Follow Us block, under the same id as the Volto block, so its stored
 * data reads the same in both frontends.
 *
 * It is a void Plone block, as Plone Aurora's Gist block is: it holds no text
 * to edit inline, and its settings are the sidebar form that `blockSchema`
 * builds.
 */
export const FOLLOW_US_BLOCK = {
  id: 'followUsBlock',
  title: 'Follow Us Block',
  group: 'common',
  category: 'common',
  icon: ShareIcon,
  view: FollowUsView,
  edit: FollowUsEdit,
  blockSchema: followUsSchema,
} as unknown as BlockConfigBase;

export default function install(config: ConfigType) {
  config.blocks.blocksConfig.followUsBlock = FOLLOW_US_BLOCK;
  return config;
}

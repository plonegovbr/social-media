/**
 * The sidebar form of the Follow Us block: the same fields as the Volto block,
 * so a block saved in one frontend is edited the same way in the other.
 * @module components/Blocks/FollowUs/schema
 */
import type { BlockEditProps, JSONSchema } from '@plone/types';
import { ownLinks } from '../../../helpers/links';
import {
  inheritedData,
  networkChoices,
  networkTitle,
  SETTINGS_BEHAVIOR,
  type SocialLink,
  type SocialMediaSettings,
} from '@plonegovbr/social-media';

/** The sidebar's labels: the block's own strings, in English. */
export const FOLLOW_US_LABELS = {
  block: 'Follow Us Block',
  title: 'Title',
  animate: 'Animate icons',
  networks: 'Networks',
  filterNetworks: 'Filter Networks',
  network: 'Network',
  align: 'Alignment',
  alignChoices: [
    ['left', 'Left'],
    ['center', 'Center'],
    ['right', 'Right'],
  ] as [string, string][],
};

/**
 * The links of the page, as the block's sidebar offers them: the page's own,
 * else those of the closest site.
 *
 * @param props The block's props, which carry the page's content.
 * @returns The links, or none when the block has no page.
 */
export function linksOfBlock(props?: Partial<BlockEditProps>): SocialLink[] {
  const properties = props?.properties;
  if (!properties) return [];
  const own = ownLinks(properties);
  if (own?.length) return own;
  const inherited = inheritedData<SocialMediaSettings>(
    properties,
    SETTINGS_BEHAVIOR,
  );
  return inherited?.social_links ?? [];
}

/**
 * The networks an editor can pick from: the page's links, by their titles, or
 * every network when there are none.
 *
 * @param links The page's links.
 * @returns `[token, title]` pairs.
 */
export function networkChoicesOf(links: SocialLink[]): [string, string][] {
  if (!links.length) return networkChoices();
  return links.map((link) => [link.id, link.title || networkTitle(link.id)]);
}

/**
 * The schema of the Follow Us block's sidebar.
 *
 * @param args The block's props, as Aurora passes them to `blockSchema`.
 * @returns The JSON schema of the block's fields.
 */
export function followUsSchema(
  args: { props?: Partial<BlockEditProps> } = {},
): JSONSchema {
  const choices = networkChoicesOf(linksOfBlock(args.props));
  return {
    title: FOLLOW_US_LABELS.block,
    fieldsets: [
      { id: 'default', title: 'Default', fields: ['title', 'animate'] },
      {
        id: 'networks',
        title: FOLLOW_US_LABELS.filterNetworks,
        fields: ['allowedNetworks'],
      },
      { id: 'styles', title: 'Styles', fields: ['align:noprefix'] },
    ],
    properties: {
      title: {
        title: FOLLOW_US_LABELS.title,
        default: '',
      },
      animate: {
        title: FOLLOW_US_LABELS.animate,
        type: 'boolean',
        default: false,
      },
      allowedNetworks: {
        title: FOLLOW_US_LABELS.networks,
        widget: 'social_media_object_list',
        // A network is all an entry here has.
        columns: ['id'],
        schema: {
          title: FOLLOW_US_LABELS.network,
          fieldsets: [{ id: 'default', title: 'Default', fields: ['id'] }],
          properties: {
            id: {
              title: FOLLOW_US_LABELS.network,
              widget: 'select',
              choices,
              noValueOption: false,
            },
          },
          required: ['id'],
        },
        default: [],
      },
      'align:noprefix': {
        title: FOLLOW_US_LABELS.align,
        widget: 'select',
        choices: FOLLOW_US_LABELS.alignChoices,
        default: 'left',
      },
    },
    required: [],
  } as JSONSchema;
}

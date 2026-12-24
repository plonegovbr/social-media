import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../../.storybook/test';
import { PAGE } from '../../../stories/fixtures';
import { FollowUsEdit } from './FollowUsEdit';
import { FollowUsView } from './FollowUsView';

const DATA = {
  '@type': 'followUsBlock' as const,
  title: 'Follow us',
  animate: true,
  allowedNetworks: [{ id: 'youtube' }, { id: 'x' }],
};

const viewMeta = {
  title: 'Components/Follow Us Block/View',
  component: FollowUsView,
  args: { data: DATA, properties: PAGE },
  parameters: {
    docs: {
      description: {
        component:
          "The published Follow Us block: an optional headline and the site's social links, filtered and ordered as the block asks. Its stored fields are the Volto block's.",
      },
    },
  },
} satisfies Meta<typeof FollowUsView>;

export default viewMeta;
type ViewStory = StoryObj<typeof viewMeta>;

export const View: ViewStory = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Follow us' }),
    ).toBeVisible();
    await expect(canvas.getAllByRole('link')).toHaveLength(2);
  },
};

export const AllLinks: ViewStory = {
  name: 'Every link of the site',
  args: { data: { '@type': 'followUsBlock' } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(4);
  },
};

export const Aligned: ViewStory = {
  name: 'Aligned to the right',
  args: {
    data: { ...DATA, styles: { 'align:noprefix': 'right' } },
  },
};

export const EditMode: StoryObj<typeof FollowUsEdit> = {
  name: 'Edit (the block in the editor)',
  render: (args) => <FollowUsEdit {...args} />,
  args: { data: DATA, properties: PAGE },
};

export const EditWithoutLinks: StoryObj<typeof FollowUsEdit> = {
  name: 'Edit, without links',
  render: (args) => <FollowUsEdit {...args} />,
  // The page of the meta is left out: this block has no links to show.
  args: { data: { '@type': 'followUsBlock' }, properties: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Add the social links/)).toBeVisible();
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from '../../.storybook/test';
import { SOCIAL_LINKS } from '../../stories/fixtures';
import { SocialNetworks } from './SocialNetworks';

const meta = {
  title: 'Components/SocialNetworks',
  component: SocialNetworks,
  args: { networks: SOCIAL_LINKS },
  parameters: {
    docs: {
      description: {
        component:
          'The social links of a site as a list of icons, in the order of the links. A link without a target is left out.',
      },
    },
  },
} satisfies Meta<typeof SocialNetworks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
  },
};

export const LeavesOutLinksWithoutTarget: Story = {
  name: 'A link without a target',
  args: {
    networks: [...SOCIAL_LINKS, { id: 'rss', title: 'RSS', href: [] }],
  },
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list');
    await expect(within(list).getAllByRole('listitem')).toHaveLength(4);
  },
};

export const Empty: Story = {
  args: { networks: [] },
};

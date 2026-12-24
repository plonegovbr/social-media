import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import { SocialNetworkIcon } from './SocialNetworkIcon';

const meta = {
  title: 'Components/SocialNetworkIcon',
  component: SocialNetworkIcon,
  args: { id: 'github', title: 'GitHub' },
  parameters: {
    docs: {
      description: {
        component:
          "A social network's icon, drawn in the text colour of the page. The title names it to a screen reader; without one the icon is hidden.",
      },
    },
  },
} satisfies Meta<typeof SocialNetworkIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'GitHub' })).toBeVisible();
  },
};

export const Hidden: Story = {
  name: 'Without a title, hidden from screen readers',
  args: { title: undefined },
};

export const Animated: Story = {
  args: { id: 'mastodon', title: 'Mastodon', animate: true },
};

export const Small: Story = {
  args: { id: 'bluesky', title: 'BlueSky', size: '24px' },
};

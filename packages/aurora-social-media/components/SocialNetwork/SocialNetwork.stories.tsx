import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import { SocialNetwork } from './SocialNetwork';

const meta = {
  title: 'Components/SocialNetwork',
  component: SocialNetwork,
  args: {
    id: 'x',
    title: 'X',
    href: 'https://x.com/ploneorgbr',
  },
  parameters: {
    docs: {
      description: {
        component:
          'The icon of a social network as a link to its profile. It opens in a new tab.',
      },
    },
  },
} satisfies Meta<typeof SocialNetwork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'X' })).toHaveAttribute(
      'target',
      '_blank',
    );
  },
};

export const Animated: Story = {
  args: { animate: true },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { FollowUs } from './FollowUs';

const meta = {
  title: 'Components/Slots/FollowUs',
  component: FollowUs,
  args: { animate: true },
  parameters: {
    docs: {
      description: {
        component:
          "The `followUs` slot: the site's social links as icons, for any place of the theme that asks for them. It shows the links of the site, or those of the project's configuration.",
      },
    },
  },
} satisfies Meta<typeof FollowUs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

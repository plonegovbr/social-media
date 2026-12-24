import type { Meta, StoryObj } from '@storybook/react-vite';
import { SOCIAL_LINKS } from '../../stories/fixtures';
import { FooterLinks } from './FooterLinks';

const meta = {
  title: 'Components/FooterLinks',
  component: FooterLinks,
  args: { title: 'Follow us', networks: SOCIAL_LINKS },
  parameters: {
    docs: {
      description: {
        component:
          "The site's social links for a footer: an optional headline above the icons.",
      },
    },
  },
} satisfies Meta<typeof FooterLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutHeadline: Story = {
  args: { title: undefined },
};

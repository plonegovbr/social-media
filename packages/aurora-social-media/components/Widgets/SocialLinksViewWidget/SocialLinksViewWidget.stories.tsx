import type { Meta, StoryObj } from '@storybook/react-vite';
import { SOCIAL_LINKS } from '../../../stories/fixtures';
import { SocialLinksViewWidget } from './SocialLinksViewWidget';

const meta = {
  title: 'Components/Widgets/SocialLinksViewWidget',
  component: SocialLinksViewWidget,
  args: { value: SOCIAL_LINKS },
  parameters: {
    docs: {
      description: {
        component:
          'The view widget of the `social_links` field: the links of a content page, as the same icons the Follow Us block shows.',
      },
    },
  },
} satisfies Meta<typeof SocialLinksViewWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

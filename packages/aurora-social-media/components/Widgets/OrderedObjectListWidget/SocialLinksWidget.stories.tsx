import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from '../../../.storybook/test';
import { SOCIAL_ROWS } from '../../../stories/fixtures';
import { SocialLinksWidget } from './OrderedObjectListWidget';

const meta = {
  title: 'Components/Widgets/SocialLinksWidget',
  component: SocialLinksWidget,
  args: {
    name: 'social_links',
    label: 'Social links',
    value: SOCIAL_ROWS,
    onChange: fn(),
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          "The edit widget of the `social_links` field, `social_media_object_list`: the networks as icons, the titles, and the same entries as Volto's widget.",
      },
    },
    a11y: {
      // Quanta\'s table adds the column of the drag handles with no label of
      // its own: a known issue of the design system, left out of the check.
      config: { rules: [{ id: 'empty-table-header', enabled: false }] },
    },
  },
} satisfies Meta<typeof SocialLinksWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('grid', {
      name: 'Social links',
    });
    await expect(table.querySelectorAll('[data-network]').length).toBe(4);
  },
};

export const ReadOnly: Story = {
  args: { readOnly: true },
};

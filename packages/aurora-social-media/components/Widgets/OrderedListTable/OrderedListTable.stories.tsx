import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from '../../../.storybook/test';
import { networkChoices, socialMediaSchema } from '@plonegovbr/social-media';
import type { ItemSchema } from '@plonegovbr/social-media';
import { SOCIAL_ROWS } from '../../../stories/fixtures';
import { OrderedListTable } from './OrderedListTable';

const SCHEMA = socialMediaSchema(
  {
    item: 'Link',
    addLink: 'Add link',
    network: 'Network',
    title: 'Title',
    titleDescription: 'Shown instead of the network name when filled in.',
    target: 'Target',
  },
  networkChoices(),
) as ItemSchema;

const meta = {
  title: 'Components/Widgets/OrderedListTable',
  component: OrderedListTable,
  args: {
    title: 'Social links',
    rows: SOCIAL_ROWS,
    schema: SCHEMA,
    columns: ['title', 'href'],
    onChangeRows: fn(),
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'An ordered list edited as a table: drag a row by its handle (the keyboard moves one too), edit or delete it, or add one. Nothing is saved here: the content form saves it. Deleting asks first.',
      },
    },
    a11y: {
      // Quanta\'s table adds the column of the drag handles with no label of
      // its own: a known issue of the design system, left out of the check.
      config: { rules: [{ id: 'empty-table-header', enabled: false }] },
    },
  },
} satisfies Meta<typeof OrderedListTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const table = within(canvasElement).getByRole('grid', {
      name: 'Social links',
    });
    await expect(table.querySelectorAll('[data-rac]').length).toBeGreaterThan(
      0,
    );
  },
};

export const Empty: Story = {
  args: { rows: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Nothing has been added yet.')).toBeVisible();
  },
};

export const Disabled: Story = {
  args: { isDisabled: true },
};

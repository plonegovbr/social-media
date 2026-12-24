import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from '../../.storybook/test';
import { ConfirmModal } from './ConfirmModal';

const meta = {
  title: 'Components/ConfirmModal',
  component: ConfirmModal,
  args: {
    open: true,
    header: 'GitHub',
    content:
      'Remove this entry from the list? It is gone once the form is saved.',
    onCancel: fn(),
    onConfirm: fn(),
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Asking before something destructive, in the page: a heading naming the thing, what is about to be lost, and two buttons where the destructive one looks destructive.',
      },
    },
  },
} satisfies Meta<typeof ConfirmModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    // The question is in a portal, in the body of the document.
    const page = within(canvasElement.ownerDocument.body);
    const confirm = await page.findByRole('button', { name: 'Delete' });
    confirm.click();
    await expect(args.onConfirm).toHaveBeenCalledOnce();
  },
};
